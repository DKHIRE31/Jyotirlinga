package com.example.audio

import android.content.Context
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import androidx.compose.runtime.Immutable
import com.example.model.AudioChapter
import com.example.model.JyotirlingaTemple
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import java.util.Locale

@Immutable
data class AudioPlaybackState(
    val activeTempleId: String? = null,
    val activeTempleName: String = "",
    val chapters: List<AudioChapter> = emptyList(),
    val currentChapterIndex: Int = 0,
    val isPlaying: Boolean = false,
    val isSpeakingVoiceAvailable: Boolean = true,
    val isTranscriptFallback: Boolean = false,
    val speechRate: Float = 1.0f,
    val progress: Float = 0f,
    val statusMessage: String? = null,
) {
    val currentChapter: AudioChapter?
        get() = chapters.getOrNull(currentChapterIndex)
}

/**
 * Genuine offline Android TextToSpeech audio guide player.
 * Gracefully falls back to timed transcript reading mode if TTS voices are unavailable.
 */
class AudioGuideController(context: Context) : TextToSpeech.OnInitListener {
    private val appContext = context.applicationContext
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main.immediate)

    private var tts: TextToSpeech? = null
    private var ttsReady = false
    private var progressJob: Job? = null
    private var pendingSpeak = false

    private val _state = MutableStateFlow(AudioPlaybackState())
    val state: StateFlow<AudioPlaybackState> = _state.asStateFlow()

    init {
        try {
            tts = TextToSpeech(appContext, this)
        } catch (_: Exception) {
            ttsReady = false
            _state.update {
                it.copy(
                    isSpeakingVoiceAvailable = false,
                    isTranscriptFallback = true,
                    statusMessage = "Voice synthesis unavailable — transcript mode active.",
                )
            }
        }
    }

    override fun onInit(status: Int) {
        if (status == TextToSpeech.SUCCESS) {
            val engine = tts ?: return
            val indiaLocale = Locale.forLanguageTag("en-IN")
            val result = engine.setLanguage(indiaLocale)
            if (result == TextToSpeech.LANG_MISSING_DATA || result == TextToSpeech.LANG_NOT_SUPPORTED) {
                engine.setLanguage(Locale.US)
            }
            engine.setSpeechRate(_state.value.speechRate)
            engine.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
                override fun onStart(utteranceId: String?) {
                    scope.launch {
                        _state.update { it.copy(isPlaying = true, progress = 0.02f) }
                    }
                }

                override fun onDone(utteranceId: String?) {
                    scope.launch {
                        if (utteranceId == _state.value.currentChapter?.id) {
                            advanceOrFinish()
                        }
                    }
                }

                @Deprecated("Deprecated in Java")
                override fun onError(utteranceId: String?) {
                    scope.launch {
                        startTranscriptFallbackTicker()
                    }
                }
            })
            ttsReady = true
            _state.update {
                it.copy(isSpeakingVoiceAvailable = true, isTranscriptFallback = false, statusMessage = null)
            }
            if (pendingSpeak) {
                pendingSpeak = false
                speakCurrentChapter()
            }
        } else {
            ttsReady = false
            _state.update {
                it.copy(
                    isSpeakingVoiceAvailable = false,
                    isTranscriptFallback = true,
                    statusMessage = "Install device TTS voice data for spoken audio.",
                )
            }
            if (pendingSpeak) {
                pendingSpeak = false
                startTranscriptFallbackTicker()
            }
        }
    }

    fun playTempleChapter(temple: JyotirlingaTemple, chapterIndex: Int = 0) {
        val safeIdx = chapterIndex.coerceIn(0, (temple.audioChapters.size - 1).coerceAtLeast(0))
        val sameChapter = _state.value.activeTempleId == temple.id &&
            _state.value.currentChapterIndex == safeIdx

        if (sameChapter && _state.value.isPlaying) {
            pause()
            return
        }

        _state.update {
            it.copy(
                activeTempleId = temple.id,
                activeTempleName = temple.name,
                chapters = temple.audioChapters,
                currentChapterIndex = safeIdx,
                progress = 0f,
                isPlaying = true,
            )
        }
        speakCurrentChapter()
    }

    fun togglePlayPause() {
        val s = _state.value
        if (s.currentChapter == null) return
        if (s.isPlaying) {
            pause()
        } else {
            _state.update { it.copy(isPlaying = true) }
            speakCurrentChapter()
        }
    }

    fun pause() {
        progressJob?.cancel()
        try {
            tts?.stop()
        } catch (_: Exception) {
        }
        _state.update { it.copy(isPlaying = false) }
    }

    fun stop() {
        progressJob?.cancel()
        try {
            tts?.stop()
        } catch (_: Exception) {
        }
        _state.update {
            AudioPlaybackState(
                isSpeakingVoiceAvailable = it.isSpeakingVoiceAvailable,
                isTranscriptFallback = it.isTranscriptFallback,
                speechRate = it.speechRate,
                statusMessage = it.statusMessage,
            )
        }
    }

    fun nextChapter() {
        val s = _state.value
        if (s.chapters.isEmpty()) return
        val next = (s.currentChapterIndex + 1).coerceAtMost(s.chapters.lastIndex)
        if (next != s.currentChapterIndex) {
            _state.update { it.copy(currentChapterIndex = next, progress = 0f, isPlaying = true) }
            speakCurrentChapter()
        }
    }

    fun previousChapter() {
        val s = _state.value
        if (s.chapters.isEmpty()) return
        val prev = (s.currentChapterIndex - 1).coerceAtLeast(0)
        _state.update { it.copy(currentChapterIndex = prev, progress = 0f, isPlaying = true) }
        speakCurrentChapter()
    }

    fun cycleSpeechRate() {
        val nextRate = when (_state.value.speechRate) {
            0.85f -> 1.0f
            1.0f -> 1.25f
            else -> 0.85f
        }
        _state.update { it.copy(speechRate = nextRate) }
        try {
            tts?.setSpeechRate(nextRate)
        } catch (_: Exception) {
        }
        if (_state.value.isPlaying) {
            speakCurrentChapter()
        }
    }

    private fun speakCurrentChapter() {
        val chapter = _state.value.currentChapter ?: return
        progressJob?.cancel()

        if (!ttsReady || !_state.value.isSpeakingVoiceAvailable) {
            if (!_state.value.isTranscriptFallback) {
                pendingSpeak = true
            } else {
                startTranscriptFallbackTicker()
            }
            return
        }

        try {
            tts?.stop()
            tts?.setSpeechRate(_state.value.speechRate)
            val fullText = "${_state.value.activeTempleName}. Chapter ${chapter.number}: ${chapter.title}. ${chapter.script}"
            val spoken = tts?.speak(fullText, TextToSpeech.QUEUE_FLUSH, null, chapter.id)
            if (spoken == TextToSpeech.ERROR) {
                startTranscriptFallbackTicker()
            } else {
                startEstimatedProgressTicker(chapter.script)
            }
        } catch (_: Exception) {
            startTranscriptFallbackTicker()
        }
    }

    private fun startEstimatedProgressTicker(script: String) {
        val words = script.split(Regex("\\s+")).size.coerceAtLeast(15)
        val totalMs = ((words / (2.35f * _state.value.speechRate)) * 1000f).toLong().coerceAtLeast(6000L)
        val start = System.currentTimeMillis()
        progressJob?.cancel()
        progressJob = scope.launch {
            while (_state.value.isPlaying) {
                val elapsed = System.currentTimeMillis() - start
                val frac = (elapsed.toFloat() / totalMs).coerceIn(0f, 0.97f)
                _state.update { it.copy(progress = frac) }
                if (elapsed >= totalMs) break
                delay(200L)
            }
        }
    }

    private fun startTranscriptFallbackTicker() {
        val chapter = _state.value.currentChapter ?: return
        _state.update {
            it.copy(
                isTranscriptFallback = true,
                isPlaying = true,
                statusMessage = "Reading transcript mode (device voice unavailable).",
            )
        }
        val words = chapter.script.split(Regex("\\s+")).size.coerceAtLeast(15)
        val totalMs = ((words / (2.5f * _state.value.speechRate)) * 1000f).toLong().coerceAtLeast(5000L)
        val start = System.currentTimeMillis()
        progressJob?.cancel()
        progressJob = scope.launch {
            while (_state.value.isPlaying) {
                val elapsed = System.currentTimeMillis() - start
                val frac = (elapsed.toFloat() / totalMs).coerceIn(0f, 1f)
                _state.update { it.copy(progress = frac) }
                if (frac >= 1f) {
                    advanceOrFinish()
                    break
                }
                delay(180L)
            }
        }
    }

    private fun advanceOrFinish() {
        val s = _state.value
        if (s.currentChapterIndex < s.chapters.lastIndex) {
            _state.update {
                it.copy(currentChapterIndex = s.currentChapterIndex + 1, progress = 0f, isPlaying = true)
            }
            speakCurrentChapter()
        } else {
            _state.update { it.copy(isPlaying = false, progress = 1f) }
        }
    }

    fun release() {
        progressJob?.cancel()
        try {
            tts?.stop()
            tts?.shutdown()
        } catch (_: Exception) {
        }
        tts = null
        scope.cancel()
    }
}

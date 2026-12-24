package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.OpenInNew
import androidx.compose.material.icons.rounded.GraphicEq
import androidx.compose.material.icons.rounded.Headphones
import androidx.compose.material.icons.rounded.LiveTv
import androidx.compose.material.icons.rounded.Pause
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.Speed
import androidx.compose.material3.Button
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.SegmentedButton
import androidx.compose.material3.SegmentedButtonDefaults
import androidx.compose.material3.SingleChoiceSegmentedButtonRow
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.model.JyotirlingaTemple
import com.example.model.LiveDarshanStatus
import com.example.ui.components.LiveStatusBadge
import com.example.ui.components.SectionHeader
import com.example.ui.components.SequenceBadge
import com.example.util.GeoUtils
import com.example.viewmodel.MainUiState

@Composable
fun LiveAudioScreen(
    state: MainUiState,
    onPlayTempleAudio: (JyotirlingaTemple, Int) -> Unit,
    onTogglePlayPause: () -> Unit,
    onCycleSpeed: () -> Unit,
    onOpenTempleDetail: (String) -> Unit,
    modifier: Modifier = Modifier,
) {
    val context = LocalContext.current
    var sectionIndex by remember { mutableIntStateOf(0) } // 0 = Live Darshan, 1 = Audio Guides

    val sortedLiveTemples = remember(state.temples) {
        state.temples.sortedBy {
            when (it.liveDarshan.status) {
                LiveDarshanStatus.LIVE_24X7 -> 0
                LiveDarshanStatus.SEASONAL -> 1
                LiveDarshanStatus.FESTIVAL_ONLY -> 2
                LiveDarshanStatus.UNAVAILABLE -> 3
            }
        }
    }

    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .statusBarsPadding()
            .testTag("live_audio_screen"),
        contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 16.dp, bottom = 112.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        item(key = "header") {
            SectionHeader(
                eyebrow = "Devotion & Listening",
                title = "Live Darshan & Audio Guides",
            )
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = "Watch official sanctum livestreams or listen to narrated 4-chapter temple guides offline.",
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
            )
            Spacer(modifier = Modifier.height(14.dp))

            SingleChoiceSegmentedButtonRow(modifier = Modifier.fillMaxWidth()) {
                SegmentedButton(
                    selected = sectionIndex == 0,
                    onClick = { sectionIndex = 0 },
                    shape = SegmentedButtonDefaults.itemShape(index = 0, count = 2),
                    icon = { Icon(Icons.Rounded.LiveTv, contentDescription = null, modifier = Modifier.size(18.dp)) },
                    modifier = Modifier.testTag("segment_live_darshan"),
                ) {
                    Text("Live Darshan")
                }
                SegmentedButton(
                    selected = sectionIndex == 1,
                    onClick = { sectionIndex = 1 },
                    shape = SegmentedButtonDefaults.itemShape(index = 1, count = 2),
                    icon = { Icon(Icons.Rounded.Headphones, contentDescription = null, modifier = Modifier.size(18.dp)) },
                    modifier = Modifier.testTag("segment_audio_guides"),
                ) {
                    Text("Audio Guides")
                }
            }
        }

        if (sectionIndex == 0) {
            items(sortedLiveTemples, key = { "live_${it.id}" }) { temple ->
                LiveDarshanCard(
                    temple = temple,
                    onWatchClick = {
                        temple.liveDarshan.streamUrl?.let { GeoUtils.openUrl(context, it) }
                    },
                    onOpenDetail = { onOpenTempleDetail(temple.id) },
                )
            }
        } else {
            item(key = "speed_row") {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text(
                        text = if (state.audioState.isTranscriptFallback) {
                            "Transcript reading mode active"
                        } else {
                            "Device voice narration • 48 chapters total"
                        },
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                    )
                    OutlinedButton(
                        onClick = onCycleSpeed,
                        shape = RoundedCornerShape(50),
                        modifier = Modifier.testTag("hub_audio_speed_btn"),
                    ) {
                        Icon(Icons.Rounded.Speed, contentDescription = null, modifier = Modifier.size(16.dp))
                        Spacer(modifier = Modifier.width(4.dp))
                        Text("${state.audioState.speechRate}×")
                    }
                }
            }
            items(state.temples, key = { "audio_${it.id}" }) { temple ->
                val isActive = state.audioState.activeTempleId == temple.id
                val isPlaying = isActive && state.audioState.isPlaying
                AudioGuideLibraryCard(
                    temple = temple,
                    isActive = isActive,
                    isPlaying = isPlaying,
                    currentChapterIndex = if (isActive) state.audioState.currentChapterIndex else 0,
                    progress = if (isActive) state.audioState.progress else 0f,
                    onPlayToggle = {
                        if (isActive) onTogglePlayPause() else onPlayTempleAudio(temple, 0)
                    },
                    onOpenDetail = { onOpenTempleDetail(temple.id) },
                )
            }
        }
    }
}

@Composable
private fun LiveDarshanCard(
    temple: JyotirlingaTemple,
    onWatchClick: () -> Unit,
    onOpenDetail: () -> Unit,
) {
    val hasStream = temple.liveDarshan.streamUrl != null

    Surface(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onOpenDetail)
            .testTag("live_card_${temple.id}"),
        shape = RoundedCornerShape(18.dp),
        color = MaterialTheme.colorScheme.surfaceContainerLowest,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
    ) {
        Column(modifier = Modifier.padding(14.dp)) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp),
            ) {
                Image(
                    painter = painterResource(id = temple.heroImageRes),
                    contentDescription = temple.name,
                    contentScale = ContentScale.Crop,
                    modifier = Modifier
                        .size(64.dp)
                        .clip(RoundedCornerShape(14.dp)),
                )
                Column(modifier = Modifier.weight(1f)) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp),
                    ) {
                        SequenceBadge(order = temple.order)
                        LiveStatusBadge(status = temple.liveDarshan.status)
                    }
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = temple.name,
                        style = MaterialTheme.typography.titleLarge,
                        color = MaterialTheme.colorScheme.onSurface,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                    )
                    Text(
                        text = "${temple.city}, ${temple.state}",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                    )
                }
            }
            Spacer(modifier = Modifier.height(8.dp))
            Text(
                text = temple.liveDarshan.timingNote,
                style = MaterialTheme.typography.labelLarge,
                color = MaterialTheme.colorScheme.onSurface,
            )
            Text(
                text = temple.liveDarshan.channelNote,
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
            )
            if (hasStream) {
                Spacer(modifier = Modifier.height(10.dp))
                Button(
                    onClick = onWatchClick,
                    shape = RoundedCornerShape(12.dp),
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(48.dp)
                        .testTag("watch_live_btn_${temple.id}"),
                ) {
                    Icon(Icons.Rounded.LiveTv, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(
                        text = if (temple.liveDarshan.status == LiveDarshanStatus.LIVE_24X7) {
                            "Watch Official Live Stream"
                        } else {
                            "Open Official Portal"
                        },
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    Icon(Icons.AutoMirrored.Rounded.OpenInNew, contentDescription = null, modifier = Modifier.size(16.dp))
                }
            }
        }
    }
}

@Composable
private fun AudioGuideLibraryCard(
    temple: JyotirlingaTemple,
    isActive: Boolean,
    isPlaying: Boolean,
    currentChapterIndex: Int,
    progress: Float,
    onPlayToggle: () -> Unit,
    onOpenDetail: () -> Unit,
) {
    val currentChapter = temple.audioChapters.getOrNull(currentChapterIndex) ?: temple.audioChapters.first()

    Surface(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onOpenDetail)
            .testTag("audio_library_card_${temple.id}"),
        shape = RoundedCornerShape(18.dp),
        color = if (isActive) {
            MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.42f)
        } else {
            MaterialTheme.colorScheme.surfaceContainerLowest
        },
        border = BorderStroke(
            1.dp,
            if (isActive) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.outlineVariant,
        ),
    ) {
        Column(modifier = Modifier.padding(14.dp)) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp),
            ) {
                Surface(
                    modifier = Modifier
                        .size(48.dp)
                        .clickable(onClick = onPlayToggle),
                    shape = CircleShape,
                    color = if (isPlaying) {
                        MaterialTheme.colorScheme.primary
                    } else {
                        MaterialTheme.colorScheme.secondaryContainer
                    },
                ) {
                    Box(contentAlignment = Alignment.Center) {
                        Icon(
                            imageVector = if (isPlaying) Icons.Rounded.Pause else Icons.Rounded.PlayArrow,
                            contentDescription = if (isPlaying) "Pause ${temple.name}" else "Play ${temple.name}",
                            tint = if (isPlaying) {
                                MaterialTheme.colorScheme.onPrimary
                            } else {
                                MaterialTheme.colorScheme.onSecondaryContainer
                            },
                            modifier = Modifier.size(26.dp),
                        )
                    }
                }
                Column(modifier = Modifier.weight(1f)) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp),
                    ) {
                        Text(
                            text = "${temple.order.toString().padStart(2, '0')} • ${temple.name}",
                            style = MaterialTheme.typography.titleLarge,
                            color = MaterialTheme.colorScheme.onSurface,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis,
                        )
                    }
                    Text(
                        text = if (isActive) {
                            "Ch. ${currentChapter.number}: ${currentChapter.title}"
                        } else {
                            "${temple.audioChapters.size} chapters • ${temple.city}, ${temple.state}"
                        },
                        style = MaterialTheme.typography.bodySmall,
                        color = if (isActive) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurfaceVariant,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                    )
                }
                Icon(
                    imageVector = Icons.Rounded.GraphicEq,
                    contentDescription = null,
                    tint = if (isPlaying) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurfaceVariant.copy(alpha = 0.4f),
                )
            }
            if (isActive) {
                Spacer(modifier = Modifier.height(10.dp))
                LinearProgressIndicator(
                    progress = { progress },
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(4.dp)
                        .clip(RoundedCornerShape(4.dp)),
                )
            }
        }
    }
}

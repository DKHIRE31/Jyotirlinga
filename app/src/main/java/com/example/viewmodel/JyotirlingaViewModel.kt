package com.example.viewmodel

import android.app.Application
import androidx.compose.runtime.Immutable
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.audio.AudioGuideController
import com.example.audio.AudioPlaybackState
import com.example.data.JyotirlingaCatalog
import com.example.data.local.YatraDatabase
import com.example.data.local.YatraRepository
import com.example.model.JyotirlingaTemple
import com.example.model.Region
import com.example.model.RoadTripPreset
import com.example.model.SavedRoadTrip
import com.example.model.TempleProgress
import com.example.util.GeoUtils
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

@Immutable
data class MainUiState(
    val searchQuery: String = "",
    val selectedRegion: Region = Region.ALL,
    val temples: List<JyotirlingaTemple> = JyotirlingaCatalog.allTemples,
    val filteredTemples: List<JyotirlingaTemple> = JyotirlingaCatalog.allTemples,
    val progressMap: Map<String, TempleProgress> = emptyMap(),
    val savedTrips: List<SavedRoadTrip> = emptyList(),
    val draftTripTitle: String = "My Jyotirlinga Yatra",
    val draftTripStopIds: List<String> = listOf("mahakaleshwar", "omkareshwar"),
    val selectedMapTempleId: String = "somnath",
    val mapRegionFilter: Region = Region.ALL,
    val showTripRouteOnMap: Boolean = true,
    val audioState: AudioPlaybackState = AudioPlaybackState(),
    val statusBanner: String? = null,
) {
    val visitedCount: Int get() = progressMap.values.count { it.isVisited }
    val bookmarkedCount: Int get() = progressMap.values.count { it.isBookmarked }
    val draftStops: List<JyotirlingaTemple> get() = JyotirlingaCatalog.getByIds(draftTripStopIds)
    val selectedMapTemple: JyotirlingaTemple
        get() = JyotirlingaCatalog.getById(selectedMapTempleId) ?: JyotirlingaCatalog.allTemples.first()
}

private data class TransientControls(
    val searchQuery: String = "",
    val selectedRegion: Region = Region.ALL,
    val draftTripTitle: String = "My Jyotirlinga Yatra",
    val draftTripStopIds: List<String> = listOf("mahakaleshwar", "omkareshwar"),
    val selectedMapTempleId: String = "somnath",
    val mapRegionFilter: Region = Region.ALL,
    val showTripRouteOnMap: Boolean = true,
    val statusBanner: String? = null,
)

class JyotirlingaViewModel(application: Application) : AndroidViewModel(application) {
    private val repository: YatraRepository = YatraRepository(
        YatraDatabase.getInstance(application).yatraDao(),
    )
    private val audioController = AudioGuideController(application)
    private val controls = MutableStateFlow(TransientControls())

    val uiState: StateFlow<MainUiState> = combine(
        controls,
        repository.observeProgressMap(),
        repository.observeSavedTrips(),
        audioController.state,
    ) { ctrl, progress, savedTrips, audio ->
        MainUiState(
            searchQuery = ctrl.searchQuery,
            selectedRegion = ctrl.selectedRegion,
            temples = JyotirlingaCatalog.allTemples,
            filteredTemples = JyotirlingaCatalog.filterTemples(ctrl.searchQuery, ctrl.selectedRegion),
            progressMap = progress,
            savedTrips = savedTrips,
            draftTripTitle = ctrl.draftTripTitle,
            draftTripStopIds = ctrl.draftTripStopIds,
            selectedMapTempleId = ctrl.selectedMapTempleId,
            mapRegionFilter = ctrl.mapRegionFilter,
            showTripRouteOnMap = ctrl.showTripRouteOnMap,
            audioState = audio,
            statusBanner = ctrl.statusBanner,
        )
    }.stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000),
        initialValue = MainUiState(),
    )

    fun onSearchQueryChange(query: String) {
        controls.update { it.copy(searchQuery = query) }
    }

    fun onRegionFilterChange(region: Region) {
        controls.update { it.copy(selectedRegion = region) }
    }

    fun onMapRegionFilterChange(region: Region) {
        controls.update { it.copy(mapRegionFilter = region) }
    }

    fun onSelectMapTemple(templeId: String) {
        controls.update { it.copy(selectedMapTempleId = templeId) }
    }

    fun onToggleShowRouteOnMap() {
        controls.update { it.copy(showTripRouteOnMap = !it.showTripRouteOnMap) }
    }

    fun clearStatusBanner() {
        controls.update { it.copy(statusBanner = null) }
    }

    fun toggleVisited(templeId: String) {
        viewModelScope.launch {
            repository.toggleVisited(templeId)
        }
    }

    fun toggleBookmark(templeId: String) {
        viewModelScope.launch {
            repository.toggleBookmark(templeId)
        }
    }

    fun savePersonalNote(templeId: String, note: String) {
        viewModelScope.launch {
            repository.saveNote(templeId, note)
            controls.update { it.copy(statusBanner = "Personal yatra note saved") }
        }
    }

    fun updateDraftTripTitle(title: String) {
        controls.update { it.copy(draftTripTitle = title) }
    }

    fun toggleTempleInDraftTrip(templeId: String) {
        val templeName = JyotirlingaCatalog.getById(templeId)?.name ?: "Temple"
        controls.update { current ->
            val updated = if (templeId in current.draftTripStopIds) {
                current.draftTripStopIds - templeId
            } else {
                current.draftTripStopIds + templeId
            }
            val msg = if (templeId in current.draftTripStopIds) {
                "Removed $templeName from active route"
            } else {
                "Added $templeName to active route"
            }
            current.copy(draftTripStopIds = updated, showTripRouteOnMap = true, statusBanner = msg)
        }
    }

    fun moveDraftStop(index: Int, direction: Int) {
        controls.update { current ->
            val list = current.draftTripStopIds.toMutableList()
            val target = index + direction
            if (index !in list.indices || target !in list.indices) return@update current
            val item = list.removeAt(index)
            list.add(target, item)
            current.copy(draftTripStopIds = list)
        }
    }

    fun clearDraftTrip() {
        controls.update {
            it.copy(
                draftTripTitle = "Custom Jyotirlinga Yatra",
                draftTripStopIds = emptyList(),
                statusBanner = "Cleared active road trip stops",
            )
        }
    }

    fun optimizeDraftRoute() {
        controls.update { current ->
            val stops = JyotirlingaCatalog.getByIds(current.draftTripStopIds)
            val optimized = GeoUtils.optimizeRouteOrder(stops).map { it.id }
            current.copy(
                draftTripStopIds = optimized,
                showTripRouteOnMap = true,
                statusBanner = "Route ordered by shortest leg distance",
            )
        }
    }

    fun loadPreset(preset: RoadTripPreset) {
        controls.update {
            it.copy(
                draftTripTitle = preset.title,
                draftTripStopIds = preset.templeIds,
                selectedMapTempleId = preset.templeIds.firstOrNull() ?: it.selectedMapTempleId,
                showTripRouteOnMap = true,
                statusBanner = "Loaded ${preset.title} (${preset.templeIds.size} stops)",
            )
        }
    }

    fun loadSavedTrip(trip: SavedRoadTrip) {
        controls.update {
            it.copy(
                draftTripTitle = trip.title,
                draftTripStopIds = trip.stopIds,
                selectedMapTempleId = trip.stopIds.firstOrNull() ?: it.selectedMapTempleId,
                showTripRouteOnMap = true,
                statusBanner = "Opened saved trip: ${trip.title}",
            )
        }
    }

    fun saveCurrentDraftTrip(note: String = "") {
        val current = controls.value
        if (current.draftTripStopIds.isEmpty()) {
            controls.update { it.copy(statusBanner = "Add at least one temple to save a trip") }
            return
        }
        viewModelScope.launch {
            repository.saveRoadTrip(current.draftTripTitle, current.draftTripStopIds, note)
            controls.update { it.copy(statusBanner = "Saved '${current.draftTripTitle}' locally") }
        }
    }

    fun deleteSavedTrip(tripId: Long) {
        viewModelScope.launch {
            repository.deleteRoadTrip(tripId)
            controls.update { it.copy(statusBanner = "Removed saved road trip") }
        }
    }

    // Audio Guide actions
    fun playAudioChapter(temple: JyotirlingaTemple, chapterIndex: Int = 0) {
        audioController.playTempleChapter(temple, chapterIndex)
    }

    fun toggleAudioPlayPause() = audioController.togglePlayPause()
    fun stopAudio() = audioController.stop()
    fun nextAudioChapter() = audioController.nextChapter()
    fun previousAudioChapter() = audioController.previousChapter()
    fun cycleAudioSpeed() = audioController.cycleSpeechRate()

    override fun onCleared() {
        audioController.release()
        super.onCleared()
    }
}

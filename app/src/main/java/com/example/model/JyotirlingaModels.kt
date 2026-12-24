package com.example.model

import androidx.annotation.DrawableRes
import androidx.compose.runtime.Immutable

enum class Region(val displayName: String) {
    ALL("All"),
    WEST("West"),
    CENTRAL("Central"),
    NORTH("North"),
    EAST("East"),
    SOUTH("South"),
}

enum class LiveDarshanStatus(val label: String) {
    LIVE_24X7("Live 24×7"),
    SEASONAL("Seasonal Stream"),
    FESTIVAL_ONLY("Festival / Trust Updates"),
    UNAVAILABLE("In-Person Only"),
}

enum class BookingAvailability(val label: String) {
    ONLINE_OFFICIAL("Online Official Portal"),
    COUNTER_AND_PORTAL("Portal + Temple Counter"),
    COUNTER_ONLY("Temple Counter Only"),
}

@Immutable
data class PortalLink(
    val label: String,
    val url: String,
    val description: String,
    val isOfficialTrust: Boolean = true,
)

@Immutable
data class BhaktanivasInfo(
    val summary: String,
    val properties: List<String>,
    val bookingPortalUrl: String?,
    val bookingLabel: String,
    val approxTariff: String,
    val checkInTips: String,
)

@Immutable
data class LiveDarshanInfo(
    val status: LiveDarshanStatus,
    val streamUrl: String?,
    val timingNote: String,
    val channelNote: String,
)

@Immutable
data class TravelGuide(
    val nearestAirport: String,
    val nearestRailway: String,
    val roadAccess: String,
    val bestSeason: String,
    val darshanTimings: String,
    val aartiSchedule: String,
    val dressCode: String,
    val recommendedStayDays: String,
    val nearbyPlaces: List<String>,
    val pilgrimTips: List<String>,
)

@Immutable
data class AudioChapter(
    val id: String,
    val number: Int,
    val title: String,
    val durationEstimate: String,
    val script: String,
)

@Immutable
data class PhotoGalleryItem(
    val id: String,
    @DrawableRes val imageRes: Int,
    val title: String,
    val caption: String,
    val tag: String,
    val focalX: Float = 0.5f,
    val focalY: Float = 0.5f,
)

@Immutable
data class JyotirlingaTemple(
    val id: String,
    val order: Int,
    val name: String,
    val subtitle: String,
    val city: String,
    val state: String,
    val region: Region,
    val latitude: Double,
    val longitude: Double,
    val mapLabelOffsetX: Float = 0f,
    val mapLabelOffsetY: Float = 0f,
    val stotramLine: String,
    val architectureStyle: String,
    val presidingDeityNote: String,
    val tagline: String,
    val historySummary: String,
    val legendStory: String,
    val historicalHighlights: List<String>,
    val officialWebsiteUrl: String,
    val abhishekAvailability: BookingAvailability,
    val abhishekRituals: List<String>,
    val abhishekBookingUrl: String?,
    val abhishekNotice: String,
    val extraPortals: List<PortalLink>,
    val bhaktanivas: BhaktanivasInfo,
    val liveDarshan: LiveDarshanInfo,
    val travelGuide: TravelGuide,
    @DrawableRes val heroImageRes: Int,
    val gallery: List<PhotoGalleryItem>,
    val audioChapters: List<AudioChapter>,
)

@Immutable
data class RoadTripPreset(
    val id: String,
    val title: String,
    val subtitle: String,
    val durationLabel: String,
    val templeIds: List<String>,
    val bestFor: String,
)

@Immutable
data class TempleProgress(
    val templeId: String,
    val isVisited: Boolean = false,
    val isBookmarked: Boolean = false,
    val personalNote: String = "",
)

@Immutable
data class SavedRoadTrip(
    val id: Long,
    val title: String,
    val stopIds: List<String>,
    val note: String,
    val createdAtMs: Long,
)

package com.example.data

import com.example.model.JyotirlingaTemple
import com.example.model.LiveDarshanStatus
import com.example.model.Region
import com.example.model.RoadTripPreset

object JyotirlingaCatalog {
    val allTemples: List<JyotirlingaTemple> = jyotirlingasPart1 + jyotirlingasPart2

    private val byId: Map<String, JyotirlingaTemple> = allTemples.associateBy { it.id }

    fun getById(id: String): JyotirlingaTemple? = byId[id]

    fun getByIds(ids: List<String>): List<JyotirlingaTemple> = ids.mapNotNull { byId[it] }

    fun filterTemples(query: String, region: Region): List<JyotirlingaTemple> {
        val trimmed = query.trim().lowercase()
        return allTemples.filter { temple ->
            val matchesRegion = region == Region.ALL || temple.region == region
            val matchesQuery = trimmed.isEmpty() ||
                temple.name.lowercase().contains(trimmed) ||
                temple.city.lowercase().contains(trimmed) ||
                temple.state.lowercase().contains(trimmed) ||
                temple.tagline.lowercase().contains(trimmed) ||
                temple.subtitle.lowercase().contains(trimmed)
            matchesRegion && matchesQuery
        }
    }

    val liveDarshanCount: Int
        get() = allTemples.count {
            it.liveDarshan.status == LiveDarshanStatus.LIVE_24X7 ||
                it.liveDarshan.status == LiveDarshanStatus.SEASONAL
        }

    val roadTripPresets: List<RoadTripPreset> = listOf(
        RoadTripPreset(
            id = "maharashtra_triad",
            title = "Maharashtra Triad",
            subtitle = "Bhimashankar • Trimbakeshwar • Grishneshwar",
            durationLabel = "4 Days • ~620 km",
            templeIds = listOf("bhimashankar", "trimbakeshwar", "grishneshwar"),
            bestFor = "Ideal weekend-plus road trip from Pune or Mumbai",
        ),
        RoadTripPreset(
            id = "gujarat_coast",
            title = "Gujarat Coastal Loop",
            subtitle = "Somnath • Nageshwar (with Dwarka)",
            durationLabel = "4 Days • ~300 km",
            templeIds = listOf("somnath", "nageshwar"),
            bestFor = "Ocean views, sunsets & smooth coastal highways",
        ),
        RoadTripPreset(
            id = "malwa_mp",
            title = "Central Malwa Loop",
            subtitle = "Mahakaleshwar • Omkareshwar",
            durationLabel = "3 Days • ~180 km",
            templeIds = listOf("mahakaleshwar", "omkareshwar"),
            bestFor = "Easy road trip via Indore combining Bhasma Aarti & Narmada",
        ),
        RoadTripPreset(
            id = "panch_jyotirlinga",
            title = "Western Heartland Five",
            subtitle = "Somnath → Nageshwar → Trimbak → Bhimashankar → Grishneshwar",
            durationLabel = "9 Days • ~1,900 km",
            templeIds = listOf("somnath", "nageshwar", "trimbakeshwar", "bhimashankar", "grishneshwar"),
            bestFor = "Grand West India self-drive pilgrimage",
        ),
        RoadTripPreset(
            id = "full_dwadasha",
            title = "Complete 12 Jyotirlingas",
            subtitle = "All 12 sacred shrines in an optimized pan-India loop",
            durationLabel = "25–30 Days • Grand Yatra",
            templeIds = listOf(
                "somnath", "nageshwar", "mahakaleshwar", "omkareshwar",
                "trimbakeshwar", "bhimashankar", "grishneshwar",
                "mallikarjuna", "rameshwaram", "baidyanath",
                "kashi_vishwanath", "kedarnath",
            ),
            bestFor = "Lifetime cross-country pilgrimage circuit",
        ),
    )

    val stotramInvocation: String =
        "Saurāṣṭre Somanāthaṁ ca Śrīśaile Mallikārjunam |\n" +
            "Ujjayinyāṁ Mahākālam Oṁkāramamaleśvaram ||"
}

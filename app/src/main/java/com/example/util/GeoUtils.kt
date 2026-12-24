package com.example.util

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.widget.Toast
import com.example.model.JyotirlingaTemple
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.roundToInt
import kotlin.math.sin
import kotlin.math.sqrt

object GeoUtils {
    private const val EARTH_RADIUS_KM = 6371.0
    private const val INDIA_ROAD_FACTOR = 1.28
    private const val AVG_HIGHWAY_KMH = 54.0

    fun airDistanceKm(
        lat1: Double,
        lon1: Double,
        lat2: Double,
        lon2: Double,
    ): Double {
        val dLat = Math.toRadians(lat2 - lat1)
        val dLon = Math.toRadians(lon2 - lon1)
        val a = sin(dLat / 2) * sin(dLat / 2) +
            cos(Math.toRadians(lat1)) * cos(Math.toRadians(lat2)) *
            sin(dLon / 2) * sin(dLon / 2)
        val c = 2 * atan2(sqrt(a), sqrt(1 - a))
        return EARTH_RADIUS_KM * c
    }

    fun estimatedRoadKm(a: JyotirlingaTemple, b: JyotirlingaTemple): Int {
        return (airDistanceKm(a.latitude, a.longitude, b.latitude, b.longitude) * INDIA_ROAD_FACTOR)
            .roundToInt()
            .coerceAtLeast(1)
    }

    fun estimatedDriveHours(roadKm: Int): Double {
        return roadKm / AVG_HIGHWAY_KMH
    }

    fun formatDuration(hours: Double): String {
        val totalMinutes = (hours * 60).roundToInt()
        val h = totalMinutes / 60
        val m = totalMinutes % 60
        return when {
            h <= 0 -> "${m}m"
            m == 0 -> "${h}h"
            else -> "${h}h ${m}m"
        }
    }

    fun totalRouteKm(stops: List<JyotirlingaTemple>): Int {
        if (stops.size < 2) return 0
        var total = 0
        for (i in 0 until stops.lastIndex) {
            total += estimatedRoadKm(stops[i], stops[i + 1])
        }
        return total
    }

    /**
     * Greedy nearest-neighbor route optimizer starting from the first stop in [stops].
     */
    fun optimizeRouteOrder(stops: List<JyotirlingaTemple>): List<JyotirlingaTemple> {
        if (stops.size <= 2) return stops
        val remaining = stops.toMutableList()
        val ordered = mutableListOf(remaining.removeAt(0))
        while (remaining.isNotEmpty()) {
            val current = ordered.last()
            val nearest = remaining.minByOrNull {
                airDistanceKm(current.latitude, current.longitude, it.latitude, it.longitude)
            } ?: break
            ordered.add(nearest)
            remaining.remove(nearest)
        }
        return ordered
    }

    fun buildGoogleMapsRouteUrl(stops: List<JyotirlingaTemple>): String? {
        if (stops.isEmpty()) return null
        if (stops.size == 1) {
            val s = stops.first()
            return "https://www.google.com/maps/search/?api=1&query=${s.latitude},${s.longitude}"
        }
        val origin = stops.first()
        val destination = stops.last()
        val waypoints = if (stops.size > 2) {
            stops.subList(1, stops.lastIndex)
                .joinToString("|") { "${it.latitude},${it.longitude}" }
        } else {
            ""
        }
        return buildString {
            append("https://www.google.com/maps/dir/?api=1")
            append("&origin=${origin.latitude},${origin.longitude}")
            append("&destination=${destination.latitude},${destination.longitude}")
            if (waypoints.isNotEmpty()) {
                append("&waypoints=${Uri.encode(waypoints)}")
            }
            append("&travelmode=driving")
        }
    }

    fun openUrl(context: Context, url: String) {
        try {
            val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url)).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            context.startActivity(intent)
        } catch (_: Exception) {
            Toast.makeText(context, "Could not open link in browser", Toast.LENGTH_SHORT).show()
        }
    }

    fun openTempleInMaps(context: Context, temple: JyotirlingaTemple) {
        val label = Uri.encode("${temple.name} Jyotirlinga, ${temple.city}")
        val geoUri = Uri.parse("geo:${temple.latitude},${temple.longitude}?q=${temple.latitude},${temple.longitude}($label)")
        try {
            val intent = Intent(Intent.ACTION_VIEW, geoUri).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            context.startActivity(intent)
        } catch (_: Exception) {
            openUrl(
                context,
                "https://www.google.com/maps/search/?api=1&query=${temple.latitude},${temple.longitude}",
            )
        }
    }

    fun openMultiStopRouteInMaps(context: Context, stops: List<JyotirlingaTemple>) {
        val url = buildGoogleMapsRouteUrl(stops) ?: return
        openUrl(context, url)
    }

    fun shareText(context: Context, title: String, body: String) {
        try {
            val sendIntent = Intent(Intent.ACTION_SEND).apply {
                type = "text/plain"
                putExtra(Intent.EXTRA_SUBJECT, title)
                putExtra(Intent.EXTRA_TEXT, body)
            }
            val chooser = Intent.createChooser(sendIntent, title).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            context.startActivity(chooser)
        } catch (_: Exception) {
            Toast.makeText(context, "Sharing unavailable on this device", Toast.LENGTH_SHORT).show()
        }
    }

    fun buildItineraryShareText(title: String, stops: List<JyotirlingaTemple>): String {
        val totalKm = totalRouteKm(stops)
        val hours = formatDuration(estimatedDriveHours(totalKm))
        return buildString {
            appendLine("Jyotirlinga Road Trip: $title")
            appendLine("Stops: ${stops.size} temples • Est. ~$totalKm km (~$hours driving)")
            appendLine()
            stops.forEachIndexed { index, temple ->
                appendLine("${index + 1}. ${temple.name} (${temple.city}, ${temple.state})")
                if (index < stops.lastIndex) {
                    val legKm = estimatedRoadKm(temple, stops[index + 1])
                    val legTime = formatDuration(estimatedDriveHours(legKm))
                    appendLine("   ↓ ~$legKm km • $legTime drive")
                }
            }
            buildGoogleMapsRouteUrl(stops)?.let {
                appendLine()
                appendLine("Google Maps Route: $it")
            }
        }
    }
}

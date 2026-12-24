package com.example.ui.components

import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.gestures.detectTransformGestures
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.drawText
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.rememberTextMeasurer
import androidx.compose.ui.unit.sp
import com.example.model.JyotirlingaTemple
import com.example.model.Region
import com.example.ui.theme.BodySans
import com.example.ui.theme.DisplaySerif
import com.example.ui.theme.LiveEmerald
import com.example.ui.theme.LiveEmeraldDark
import com.example.ui.theme.MapBorderDark
import com.example.ui.theme.MapBorderLight
import com.example.ui.theme.MapLandDark
import com.example.ui.theme.MapLandLight
import com.example.ui.theme.MapOceanDark
import com.example.ui.theme.MapOceanLight
import kotlin.math.hypot

// Geographic bounds enclosing India cleanly inside the cartographic viewport
private const val MIN_LON = 67.2
private const val MAX_LON = 97.6
private const val MIN_LAT = 6.5
private const val MAX_LAT = 37.3

// Accurate simplified India mainland outline (lat, lon) in clockwise order
private val indiaMainlandGeo: List<Pair<Double, Double>> = listOf(
    37.0 to 74.6, 35.8 to 76.2, 35.4 to 78.0, 34.4 to 79.1, 32.8 to 79.0,
    31.5 to 78.9, 30.8 to 79.9, 30.2 to 80.9, 29.0 to 80.2, 28.4 to 81.4,
    27.6 to 83.2, 26.8 to 85.4, 26.5 to 87.9, 27.9 to 88.2, 27.2 to 89.0,
    26.8 to 90.0, 27.3 to 91.6, 28.1 to 93.8, 29.2 to 95.8, 28.0 to 97.2,
    26.8 to 95.5, 25.6 to 94.6, 24.0 to 93.8, 22.8 to 92.8, 24.1 to 92.2,
    25.2 to 91.8, 25.2 to 89.9, 24.2 to 89.0, 22.3 to 89.1, 21.7 to 88.2,
    21.4 to 87.0, 20.1 to 86.3, 19.2 to 84.8, 17.7 to 83.3, 16.5 to 82.2,
    15.8 to 80.6, 13.8 to 80.3, 12.1 to 79.9, 10.3 to 79.9, 9.2 to 79.2,
    8.1 to 77.5, 8.9 to 76.5, 10.8 to 75.9, 12.9 to 74.8, 15.4 to 73.8,
    17.4 to 73.1, 19.1 to 72.8, 20.9 to 72.9, 21.6 to 72.5, 21.9 to 72.1,
    20.7 to 70.9, 20.9 to 70.4, 21.6 to 69.6, 22.3 to 68.9, 23.0 to 68.5,
    23.8 to 68.3, 24.2 to 69.6, 24.8 to 71.0, 26.8 to 70.1, 28.0 to 70.6,
    29.5 to 72.9, 31.1 to 74.5, 32.6 to 74.7, 34.1 to 74.0, 35.6 to 74.1,
)

// Sri Lanka silhouette for geographic richness
private val sriLankaGeo: List<Pair<Double, Double>> = listOf(
    9.8 to 80.2, 9.0 to 80.9, 7.8 to 81.8, 6.0 to 81.1,
    6.1 to 80.1, 7.3 to 79.8, 8.7 to 79.8,
)

// Subtle internal state/regional divider polylines for cartographic character
private val decorativeGridLines: List<Pair<Pair<Double, Double>, Pair<Double, Double>>> = listOf(
    (22.0 to 72.5) to (22.0 to 74.5), // Gujarat/MP hint
    (21.4 to 74.2) to (21.4 to 80.8), // MH/MP border feel
    (16.0 to 74.0) to (18.2 to 77.6), // MH/KA hint
    (19.0 to 78.0) to (17.0 to 82.0), // TS/AP hint
    (25.2 to 76.5) to (24.5 to 82.8), // UP/MP hint
    (24.0 to 83.4) to (26.5 to 87.2), // Bihar/JH hint
)

/**
 * Interactive zero-API-key cartographic India map plotting all 12 Jyotirlingas
 * at exact lat/lon coordinates with pinch-to-zoom, panning, glowing route lines,
 * and tap-to-select temple pins.
 */
@Composable
fun IndiaYatraMap(
    temples: List<JyotirlingaTemple>,
    selectedTempleId: String,
    activeRouteIds: List<String>,
    visitedIds: Set<String>,
    regionFilter: Region,
    showRoute: Boolean,
    resetTrigger: Int,
    onTempleTap: (JyotirlingaTemple) -> Unit,
    modifier: Modifier = Modifier,
) {
    val isDark = isSystemInDarkTheme()
    val oceanColor = if (isDark) MapOceanDark else MapOceanLight
    val landColor = if (isDark) MapLandDark else MapLandLight
    val borderColor = if (isDark) MapBorderDark else MapBorderLight
    val primaryColor = MaterialTheme.colorScheme.primary
    val routeColor = MaterialTheme.colorScheme.secondary
    val visitedColor = if (isDark) LiveEmeraldDark else LiveEmerald
    val goldColor = MaterialTheme.colorScheme.tertiary
    val labelColor = MaterialTheme.colorScheme.onBackground
    val mutedColor = MaterialTheme.colorScheme.onSurfaceVariant

    val textMeasurer = rememberTextMeasurer()

    var zoom by remember(resetTrigger) { mutableFloatStateOf(1f) }
    var panOffset by remember(resetTrigger) { mutableStateOf(Offset.Zero) }
    var canvasSize by remember { mutableStateOf(Pair(1f, 1f)) }

    val pulseTransition = rememberInfiniteTransition(label = "map_pin_pulse")
    val pulseRadiusFactor by pulseTransition.animateFloat(
        initialValue = 1f,
        targetValue = 2.05f,
        animationSpec = infiniteRepeatable(
            animation = tween(1400, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Restart,
        ),
        label = "pulse_r",
    )
    val pulseAlpha by pulseTransition.animateFloat(
        initialValue = 0.55f,
        targetValue = 0f,
        animationSpec = infiniteRepeatable(
            animation = tween(1400, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Restart,
        ),
        label = "pulse_a",
    )

    // Map lat/lon into Canvas coordinates preserving India's natural aspect ratio
    fun project(lat: Double, lon: Double, w: Float, h: Float): Offset {
        val padX = w * 0.06f
        val padY = h * 0.06f
        val usableW = (w - padX * 2f).coerceAtLeast(1f)
        val usableH = (h - padY * 2f).coerceAtLeast(1f)

        val geoW = (MAX_LON - MIN_LON).toFloat()
        val geoH = (MAX_LAT - MIN_LAT).toFloat() * 1.08f // subtle latitude cosine adjustment
        val scale = minOf(usableW / geoW, usableH / geoH)
        val drawnW = geoW * scale
        val drawnH = geoH * scale
        val offsetX = (w - drawnW) / 2f
        val offsetY = (h - drawnH) / 2f

        val x = offsetX + ((lon - MIN_LON).toFloat() * scale)
        val y = offsetY + ((MAX_LAT - lat).toFloat() * 1.08f * scale)
        return Offset(x, y)
    }

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(oceanColor)
            .testTag("india_yatra_map")
            .pointerInput(resetTrigger) {
                detectTransformGestures { _, pan, gestureZoom, _ ->
                    val newZoom = (zoom * gestureZoom).coerceIn(1f, 3.6f)
                    zoom = newZoom
                    val maxPanX = size.width * (newZoom - 1f) * 0.55f
                    val maxPanY = size.height * (newZoom - 1f) * 0.55f
                    panOffset = Offset(
                        x = (panOffset.x + pan.x).coerceIn(-maxPanX, maxPanX),
                        y = (panOffset.y + pan.y).coerceIn(-maxPanY, maxPanY),
                    )
                }
            }
            .pointerInput(temples, zoom, panOffset, canvasSize) {
                detectTapGestures { tap ->
                    val (w, h) = canvasSize
                    val center = Offset(w / 2f, h / 2f)
                    val nearest = temples.minByOrNull { t ->
                        val base = project(t.latitude, t.longitude, w, h)
                        val transformed = Offset(
                            x = (base.x - center.x) * zoom + center.x + panOffset.x,
                            y = (base.y - center.y) * zoom + center.y + panOffset.y,
                        )
                        hypot(tap.x - transformed.x, tap.y - transformed.y)
                    }
                    if (nearest != null) {
                        val base = project(nearest.latitude, nearest.longitude, w, h)
                        val transformed = Offset(
                            x = (base.x - center.x) * zoom + center.x + panOffset.x,
                            y = (base.y - center.y) * zoom + center.y + panOffset.y,
                        )
                        if (hypot(tap.x - transformed.x, tap.y - transformed.y) <= 95f) {
                            onTempleTap(nearest)
                        }
                    }
                }
            },
    ) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height
            canvasSize = Pair(w, h)
            val center = Offset(w / 2f, h / 2f)

            // Subtle lat/lon graticule on the ocean backdrop
            val gridColor = borderColor.copy(alpha = 0.22f)
            val latSteps = listOf(10.0, 15.0, 20.0, 25.0, 30.0, 35.0)
            val lonSteps = listOf(70.0, 75.0, 80.0, 85.0, 90.0, 95.0)

            withTransform({
                translate(left = panOffset.x, top = panOffset.y)
                scale(scaleX = zoom, scaleY = zoom, pivot = center)
            }) {
                latSteps.forEach { lat ->
                    val p1 = project(lat, MIN_LON - 4.0, w, h)
                    val p2 = project(lat, MAX_LON + 4.0, w, h)
                    drawLine(gridColor, p1, p2, strokeWidth = 1f / zoom)
                }
                lonSteps.forEach { lon ->
                    val p1 = project(MIN_LAT - 4.0, lon, w, h)
                    val p2 = project(MAX_LAT + 4.0, lon, w, h)
                    drawLine(gridColor, p1, p2, strokeWidth = 1f / zoom)
                }

                // India mainland polygon with subtle coastal halo shadow
                val indiaPath = Path().apply {
                    indiaMainlandGeo.forEachIndexed { idx, (lat, lon) ->
                        val p = project(lat, lon, w, h)
                        if (idx == 0) moveTo(p.x, p.y) else lineTo(p.x, p.y)
                    }
                    close()
                }
                drawPath(
                    path = indiaPath,
                    color = borderColor.copy(alpha = 0.24f),
                    style = Stroke(width = 9f / zoom, join = StrokeJoin.Round, cap = StrokeCap.Round),
                )
                drawPath(path = indiaPath, color = landColor)
                drawPath(
                    path = indiaPath,
                    color = borderColor,
                    style = Stroke(width = 2.4f / zoom, join = StrokeJoin.Round, cap = StrokeCap.Round),
                )

                // Sri Lanka
                val sriLankaPath = Path().apply {
                    sriLankaGeo.forEachIndexed { idx, (lat, lon) ->
                        val p = project(lat, lon, w, h)
                        if (idx == 0) moveTo(p.x, p.y) else lineTo(p.x, p.y)
                    }
                    close()
                }
                drawPath(path = sriLankaPath, color = landColor.copy(alpha = 0.8f))
                drawPath(
                    path = sriLankaPath,
                    color = borderColor.copy(alpha = 0.7f),
                    style = Stroke(width = 1.6f / zoom, join = StrokeJoin.Round),
                )

                // Subtle regional guide strokes inside India
                val innerBorderStroke = Stroke(
                    width = 1.1f / zoom,
                    pathEffect = PathEffect.dashPathEffect(floatArrayOf(6f / zoom, 5f / zoom), 0f),
                )
                decorativeGridLines.forEach { (start, end) ->
                    drawLine(
                        color = borderColor.copy(alpha = 0.42f),
                        start = project(start.first, start.second, w, h),
                        end = project(end.first, end.second, w, h),
                        strokeWidth = innerBorderStroke.width,
                        pathEffect = innerBorderStroke.pathEffect,
                    )
                }

                // Subtle ocean labels
                val oceanLabelStyle = TextStyle(
                    fontFamily = DisplaySerif,
                    fontSize = (13f / zoom.coerceAtLeast(1f)).coerceAtLeast(9f).sp,
                    color = mutedColor.copy(alpha = 0.48f),
                    letterSpacing = 1.6.sp,
                )
                val arabianPos = project(15.2, 68.2, w, h)
                drawText(textMeasurer, "ARABIAN\nSEA", topLeft = arabianPos, style = oceanLabelStyle)
                val bayPos = project(15.0, 84.8, w, h)
                drawText(textMeasurer, "BAY OF\nBENGAL", topLeft = bayPos, style = oceanLabelStyle)

                // Active road trip route line
                if (showRoute && activeRouteIds.size >= 2) {
                    val templeLookup = temples.associateBy { it.id }
                    val routeStops = activeRouteIds.mapNotNull { templeLookup[it] }
                    val routePath = Path().apply {
                        routeStops.forEachIndexed { idx, t ->
                            val pt = project(t.latitude, t.longitude, w, h)
                            if (idx == 0) moveTo(pt.x, pt.y) else lineTo(pt.x, pt.y)
                        }
                    }
                    // Soft glow underlay
                    drawPath(
                        path = routePath,
                        color = routeColor.copy(alpha = 0.25f),
                        style = Stroke(width = 8f / zoom, cap = StrokeCap.Round, join = StrokeJoin.Round),
                    )
                    // Dashed crisp route line
                    drawPath(
                        path = routePath,
                        color = routeColor,
                        style = Stroke(
                            width = 3.2f / zoom,
                            cap = StrokeCap.Round,
                            join = StrokeJoin.Round,
                            pathEffect = PathEffect.dashPathEffect(floatArrayOf(12f / zoom, 8f / zoom), 0f),
                        ),
                    )
                }

                // Plot all 12 Jyotirlinga markers
                temples.forEach { temple ->
                    val pos = project(temple.latitude, temple.longitude, w, h)
                    val isSelected = temple.id == selectedTempleId
                    val isInRoute = showRoute && temple.id in activeRouteIds
                    val isVisited = temple.id in visitedIds
                    val matchesRegion = regionFilter == Region.ALL || temple.region == regionFilter
                    val pinAlpha = if (matchesRegion || isSelected || isInRoute) 1f else 0.3f

                    val basePinRadius = if (isSelected) 11.5f / zoom else if (isInRoute) 9.5f / zoom else 7.8f / zoom
                    val pinColor = when {
                        isSelected -> primaryColor
                        isInRoute -> routeColor
                        isVisited -> visitedColor
                        else -> goldColor
                    }

                    if (isSelected) {
                        drawCircle(
                            color = primaryColor.copy(alpha = pulseAlpha),
                            radius = basePinRadius * pulseRadiusFactor,
                            center = pos,
                        )
                    }

                    // Crisp outer ring
                    drawCircle(
                        color = Color.White.copy(alpha = pinAlpha),
                        radius = basePinRadius + (2.5f / zoom),
                        center = pos,
                    )
                    // Inner marker dot
                    drawCircle(
                        color = pinColor.copy(alpha = pinAlpha),
                        radius = basePinRadius,
                        center = pos,
                    )

                    // Show route sequence number or subtle dot inside marker
                    if (isInRoute) {
                        val seq = activeRouteIds.indexOf(temple.id) + 1
                        val badgeResult = textMeasurer.measure(
                            text = seq.toString(),
                            style = TextStyle(
                                fontFamily = BodySans,
                                fontWeight = FontWeight.Bold,
                                fontSize = (9.5f / zoom.coerceAtLeast(1f)).coerceAtLeast(5.5f).sp,
                                color = Color.White,
                            ),
                        )
                        drawText(
                            textLayoutResult = badgeResult,
                            topLeft = Offset(
                                pos.x - badgeResult.size.width / 2f,
                                pos.y - badgeResult.size.height / 2f,
                            ),
                        )
                    }

                    // Label with smart manual offsets so MH, MP, GJ pins never overlap
                    val labelStyle = TextStyle(
                        fontFamily = BodySans,
                        fontWeight = if (isSelected || isInRoute) FontWeight.Bold else FontWeight.SemiBold,
                        fontSize = (if (isSelected) 11.5f else 9.8f).div(zoom.coerceAtLeast(1f)).coerceAtLeast(5.5f).sp,
                        color = (if (isSelected) primaryColor else labelColor).copy(alpha = pinAlpha),
                    )
                    val measured = textMeasurer.measure(temple.name, labelStyle)
                    val ox = (temple.mapLabelOffsetX / zoom) * density
                    val oy = (temple.mapLabelOffsetY / zoom) * density
                    val labelPos = Offset(
                        x = pos.x + ox * 0.42f - (if (temple.mapLabelOffsetX < 0f) measured.size.width * 0.3f else 0f),
                        y = pos.y + oy * 0.42f - measured.size.height / 2f,
                    )
                    // Subtle halo stroke behind text for readability over borders
                    drawText(
                        textMeasurer = textMeasurer,
                        text = temple.name,
                        topLeft = Offset(labelPos.x + 1f / zoom, labelPos.y + 1f / zoom),
                        style = labelStyle.copy(color = landColor.copy(alpha = 0.85f * pinAlpha)),
                    )
                    drawText(
                        textLayoutResult = measured,
                        topLeft = labelPos,
                    )
                }
            }
        }
    }
}

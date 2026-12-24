package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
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
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.ArrowDownward
import androidx.compose.material.icons.rounded.ArrowUpward
import androidx.compose.material.icons.rounded.AutoFixHigh
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.DeleteOutline
import androidx.compose.material.icons.rounded.Directions
import androidx.compose.material.icons.rounded.RadioButtonUnchecked
import androidx.compose.material.icons.rounded.Route
import androidx.compose.material.icons.rounded.Save
import androidx.compose.material.icons.rounded.Share
import androidx.compose.material3.Button
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.data.JyotirlingaCatalog
import com.example.model.RoadTripPreset
import com.example.model.SavedRoadTrip
import com.example.ui.components.SacredEmptyState
import com.example.ui.components.SectionHeader
import com.example.ui.components.SequenceBadge
import com.example.ui.theme.LiveEmerald
import com.example.util.GeoUtils
import com.example.viewmodel.MainUiState

@Composable
fun YatraPlannerScreen(
    state: MainUiState,
    onTitleChange: (String) -> Unit,
    onMoveStop: (Int, Int) -> Unit,
    onRemoveStop: (String) -> Unit,
    onOptimizeRoute: () -> Unit,
    onSaveTrip: () -> Unit,
    onClearTrip: () -> Unit,
    onLoadPreset: (RoadTripPreset) -> Unit,
    onLoadSavedTrip: (SavedRoadTrip) -> Unit,
    onDeleteSavedTrip: (Long) -> Unit,
    onToggleVisited: (String) -> Unit,
    onOpenTempleDetail: (String) -> Unit,
    modifier: Modifier = Modifier,
) {
    val context = LocalContext.current
    val draftStops = state.draftStops
    val totalKm = remember(draftStops) { GeoUtils.totalRouteKm(draftStops) }
    val totalHours = remember(totalKm) { GeoUtils.formatDuration(GeoUtils.estimatedDriveHours(totalKm)) }
    val visitedFraction = (state.visitedCount / 12f).coerceIn(0f, 1f)

    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .statusBarsPadding()
            .testTag("yatra_planner_screen"),
        contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 16.dp, bottom = 112.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp),
    ) {
        item(key = "header") {
            SectionHeader(
                eyebrow = "Pilgrimage Companion",
                title = "Road Trip & Progress",
            )
        }

        // Visited Progress Card
        item(key = "progress_card") {
            Surface(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                color = MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.5f),
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.primary.copy(alpha = 0.25f)),
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Column {
                            Text(
                                text = "${state.visitedCount} of 12 Jyotirlingas Visited",
                                style = MaterialTheme.typography.titleLarge,
                                color = MaterialTheme.colorScheme.onBackground,
                            )
                            Text(
                                text = "${state.bookmarkedCount} bookmarked for future yatras",
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant,
                            )
                        }
                        Surface(
                            shape = CircleShape,
                            color = MaterialTheme.colorScheme.primary,
                        ) {
                            Text(
                                text = "${((visitedFraction * 100).toInt())}%",
                                style = MaterialTheme.typography.labelLarge.copy(fontWeight = FontWeight.Bold),
                                color = MaterialTheme.colorScheme.onPrimary,
                                modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
                            )
                        }
                    }
                    Spacer(modifier = Modifier.height(10.dp))
                    LinearProgressIndicator(
                        progress = { visitedFraction },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(7.dp)
                            .clip(RoundedCornerShape(50)),
                        color = LiveEmerald,
                        trackColor = MaterialTheme.colorScheme.surfaceContainerLowest,
                    )
                }
            }
        }

        // Active Road Trip Builder
        item(key = "route_builder") {
            Surface(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                color = MaterialTheme.colorScheme.surfaceContainerLowest,
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Text(
                            text = "Active Road Trip",
                            style = MaterialTheme.typography.headlineSmall,
                            color = MaterialTheme.colorScheme.onSurface,
                        )
                        if (draftStops.isNotEmpty()) {
                            Text(
                                text = "Clear",
                                style = MaterialTheme.typography.labelLarge,
                                color = MaterialTheme.colorScheme.error,
                                modifier = Modifier
                                    .clickable(onClick = onClearTrip)
                                    .padding(horizontal = 8.dp, vertical = 6.dp),
                            )
                        }
                    }
                    Spacer(modifier = Modifier.height(8.dp))
                    OutlinedTextField(
                        value = state.draftTripTitle,
                        onValueChange = onTitleChange,
                        label = { Text("Itinerary Name") },
                        singleLine = true,
                        shape = RoundedCornerShape(14.dp),
                        modifier = Modifier
                            .fillMaxWidth()
                            .testTag("trip_title_input"),
                    )
                    Spacer(modifier = Modifier.height(10.dp))

                    if (draftStops.isEmpty()) {
                        SacredEmptyState(
                            icon = Icons.Rounded.Route,
                            title = "No stops selected yet",
                            description = "Add temples from Explore or Map, or load a curated circuit below.",
                        )
                    } else {
                        // Summary Bar
                        Surface(
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(12.dp),
                            color = MaterialTheme.colorScheme.secondaryContainer.copy(alpha = 0.6f),
                        ) {
                            Row(
                                modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
                                horizontalArrangement = Arrangement.SpaceBetween,
                            ) {
                                Text(
                                    text = "${draftStops.size} stops",
                                    style = MaterialTheme.typography.labelLarge,
                                    color = MaterialTheme.colorScheme.onSecondaryContainer,
                                )
                                Text(
                                    text = if (draftStops.size >= 2) {
                                        "Est. ~$totalKm km • $totalHours drive"
                                    } else {
                                        "Add 1 more stop for route estimate"
                                    },
                                    style = MaterialTheme.typography.labelLarge,
                                    color = MaterialTheme.colorScheme.onSecondaryContainer,
                                )
                            }
                        }
                        Spacer(modifier = Modifier.height(10.dp))

                        // Ordered Stops with Reordering & Leg Distance
                        draftStops.forEachIndexed { idx, temple ->
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clickable { onOpenTempleDetail(temple.id) }
                                    .padding(vertical = 4.dp),
                                verticalAlignment = Alignment.CenterVertically,
                            ) {
                                Surface(
                                    modifier = Modifier.size(28.dp),
                                    shape = CircleShape,
                                    color = MaterialTheme.colorScheme.secondary,
                                ) {
                                    Box(contentAlignment = Alignment.Center) {
                                        Text(
                                            text = (idx + 1).toString(),
                                            style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold),
                                            color = MaterialTheme.colorScheme.onSecondary,
                                        )
                                    }
                                }
                                Spacer(modifier = Modifier.width(10.dp))
                                Column(modifier = Modifier.weight(1f)) {
                                    Text(
                                        text = temple.name,
                                        style = MaterialTheme.typography.titleSmall,
                                        color = MaterialTheme.colorScheme.onSurface,
                                    )
                                    Text(
                                        text = "${temple.city}, ${temple.state}",
                                        style = MaterialTheme.typography.bodySmall,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                                    )
                                }
                                IconButton(
                                    onClick = { onMoveStop(idx, -1) },
                                    enabled = idx > 0,
                                ) {
                                    Icon(
                                        Icons.Rounded.ArrowUpward,
                                        contentDescription = "Move stop up",
                                        modifier = Modifier.size(18.dp),
                                    )
                                }
                                IconButton(
                                    onClick = { onMoveStop(idx, 1) },
                                    enabled = idx < draftStops.lastIndex,
                                ) {
                                    Icon(
                                        Icons.Rounded.ArrowDownward,
                                        contentDescription = "Move stop down",
                                        modifier = Modifier.size(18.dp),
                                    )
                                }
                                IconButton(onClick = { onRemoveStop(temple.id) }) {
                                    Icon(
                                        Icons.Rounded.Close,
                                        contentDescription = "Remove stop",
                                        modifier = Modifier.size(18.dp),
                                    )
                                }
                            }
                            if (idx < draftStops.lastIndex) {
                                val legKm = GeoUtils.estimatedRoadKm(temple, draftStops[idx + 1])
                                val legTime = GeoUtils.formatDuration(GeoUtils.estimatedDriveHours(legKm))
                                Text(
                                    text = "   ↓  ~$legKm km  •  $legTime highway estimate",
                                    style = MaterialTheme.typography.labelSmall,
                                    color = MaterialTheme.colorScheme.secondary,
                                    modifier = Modifier.padding(start = 26.dp, top = 2.dp, bottom = 2.dp),
                                )
                            }
                        }

                        Spacer(modifier = Modifier.height(12.dp))
                        // Actions Row 1: Optimize & Save
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            OutlinedButton(
                                onClick = onOptimizeRoute,
                                enabled = draftStops.size >= 3,
                                shape = RoundedCornerShape(12.dp),
                                modifier = Modifier
                                    .weight(1f)
                                    .height(48.dp)
                                    .testTag("optimize_route_btn"),
                            ) {
                                Icon(Icons.Rounded.AutoFixHigh, contentDescription = null, modifier = Modifier.size(16.dp))
                                Spacer(modifier = Modifier.width(4.dp))
                                Text("Optimize", maxLines = 1)
                            }
                            FilledTonalButton(
                                onClick = onSaveTrip,
                                shape = RoundedCornerShape(12.dp),
                                modifier = Modifier
                                    .weight(1f)
                                    .height(48.dp)
                                    .testTag("save_trip_btn"),
                            ) {
                                Icon(Icons.Rounded.Save, contentDescription = null, modifier = Modifier.size(16.dp))
                                Spacer(modifier = Modifier.width(4.dp))
                                Text("Save Trip", maxLines = 1)
                            }
                        }
                        Spacer(modifier = Modifier.height(8.dp))
                        // Actions Row 2: Google Maps & Share
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            Button(
                                onClick = { GeoUtils.openMultiStopRouteInMaps(context, draftStops) },
                                shape = RoundedCornerShape(12.dp),
                                modifier = Modifier
                                    .weight(1f)
                                    .height(48.dp)
                                    .testTag("launch_maps_route_btn"),
                            ) {
                                Icon(Icons.Rounded.Directions, contentDescription = null, modifier = Modifier.size(18.dp))
                                Spacer(modifier = Modifier.width(6.dp))
                                Text("Open in Maps", maxLines = 1)
                            }
                            OutlinedButton(
                                onClick = {
                                    val shareBody = GeoUtils.buildItineraryShareText(state.draftTripTitle, draftStops)
                                    GeoUtils.shareText(context, state.draftTripTitle, shareBody)
                                },
                                shape = RoundedCornerShape(12.dp),
                                modifier = Modifier
                                    .height(48.dp)
                                    .testTag("share_trip_btn"),
                            ) {
                                Icon(Icons.Rounded.Share, contentDescription = "Share road trip itinerary", modifier = Modifier.size(18.dp))
                            }
                        }
                    }
                }
            }
        }

        // Curated Presets Strip
        item(key = "presets_heading") {
            SectionHeader(eyebrow = "Quick Start", title = "Curated Yatra Circuits")
        }
        item(key = "presets_row") {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                JyotirlingaCatalog.roadTripPresets.forEach { preset ->
                    Surface(
                        modifier = Modifier
                            .width(230.dp)
                            .clickable { onLoadPreset(preset) }
                            .testTag("preset_card_${preset.id}"),
                        shape = RoundedCornerShape(18.dp),
                        color = MaterialTheme.colorScheme.surfaceContainerLowest,
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
                    ) {
                        Column(modifier = Modifier.padding(14.dp)) {
                            Text(
                                text = preset.durationLabel.uppercase(),
                                style = MaterialTheme.typography.labelSmall,
                                color = MaterialTheme.colorScheme.primary,
                            )
                            Spacer(modifier = Modifier.height(3.dp))
                            Text(
                                text = preset.title,
                                style = MaterialTheme.typography.titleLarge,
                                color = MaterialTheme.colorScheme.onSurface,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                            )
                            Spacer(modifier = Modifier.height(4.dp))
                            Text(
                                text = preset.subtitle,
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant,
                                maxLines = 2,
                                overflow = TextOverflow.Ellipsis,
                            )
                            Spacer(modifier = Modifier.height(8.dp))
                            Text(
                                text = "Load Route →",
                                style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold),
                                color = MaterialTheme.colorScheme.secondary,
                            )
                        }
                    }
                }
            }
        }

        // Saved Road Trips
        if (state.savedTrips.isNotEmpty()) {
            item(key = "saved_heading") {
                SectionHeader(eyebrow = "Saved Offline", title = "Your Road Trips")
            }
            items(state.savedTrips, key = { "saved_${it.id}" }) { trip ->
                val stops = JyotirlingaCatalog.getByIds(trip.stopIds)
                val km = GeoUtils.totalRouteKm(stops)
                Surface(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { onLoadSavedTrip(trip) },
                    shape = RoundedCornerShape(16.dp),
                    color = MaterialTheme.colorScheme.surfaceContainerLowest,
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
                ) {
                    Row(
                        modifier = Modifier.padding(start = 14.dp, end = 6.dp, top = 10.dp, bottom = 10.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(trip.title, style = MaterialTheme.typography.titleMedium)
                            Text(
                                text = "${stops.size} stops • ~$km km • ${stops.joinToString(" → ") { it.name }}",
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant,
                                maxLines = 2,
                                overflow = TextOverflow.Ellipsis,
                            )
                        }
                        IconButton(onClick = { onDeleteSavedTrip(trip.id) }) {
                            Icon(
                                Icons.Rounded.DeleteOutline,
                                contentDescription = "Delete saved trip",
                                tint = MaterialTheme.colorScheme.error,
                            )
                        }
                    }
                }
            }
        }

        // 12-Shrine Checklist
        item(key = "checklist_heading") {
            SectionHeader(eyebrow = "Lifetime Tracker", title = "12 Jyotirlinga Checklist")
        }
        items(state.temples, key = { "chk_${it.id}" }) { temple ->
            val progress = state.progressMap[temple.id]
            val visited = progress?.isVisited == true
            val bookmarked = progress?.isBookmarked == true

            Surface(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { onOpenTempleDetail(temple.id) },
                shape = RoundedCornerShape(14.dp),
                color = MaterialTheme.colorScheme.surfaceContainerLowest,
                border = BorderStroke(
                    1.dp,
                    if (visited) LiveEmerald.copy(alpha = 0.4f) else MaterialTheme.colorScheme.outlineVariant,
                ),
            ) {
                Row(
                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    IconButton(
                        onClick = { onToggleVisited(temple.id) },
                        modifier = Modifier.testTag("checklist_visited_${temple.id}"),
                    ) {
                        Icon(
                            imageVector = if (visited) Icons.Rounded.CheckCircle else Icons.Rounded.RadioButtonUnchecked,
                            contentDescription = "Toggle visited ${temple.name}",
                            tint = if (visited) LiveEmerald else MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                    }
                    SequenceBadge(order = temple.order)
                    Spacer(modifier = Modifier.width(10.dp))
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = temple.name,
                            style = MaterialTheme.typography.titleSmall,
                            color = MaterialTheme.colorScheme.onSurface,
                        )
                        Text(
                            text = "${temple.city}, ${temple.state}",
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                    }
                    if (bookmarked) {
                        Icon(
                            Icons.Rounded.Bookmark,
                            contentDescription = "Bookmarked",
                            tint = MaterialTheme.colorScheme.primary,
                            modifier = Modifier.padding(end = 8.dp).size(18.dp),
                        )
                    }
                }
            }
        }
    }
}

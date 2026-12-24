package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.AddRoad
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Directions
import androidx.compose.material.icons.rounded.MyLocation
import androidx.compose.material.icons.rounded.Route
import androidx.compose.material3.Button
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.data.JyotirlingaCatalog
import com.example.model.Region
import com.example.model.RoadTripPreset
import com.example.ui.components.IndiaYatraMap
import com.example.ui.components.LiveStatusBadge
import com.example.ui.components.SequenceBadge
import com.example.ui.theme.LiveEmerald
import com.example.util.GeoUtils
import com.example.viewmodel.MainUiState

@Composable
fun MapScreen(
    state: MainUiState,
    onSelectTemple: (String) -> Unit,
    onRegionChange: (Region) -> Unit,
    onToggleRouteVisibility: () -> Unit,
    onToggleTempleInTrip: (String) -> Unit,
    onLoadPreset: (RoadTripPreset) -> Unit,
    onOpenTempleDetail: (String) -> Unit,
    onOpenPlannerTab: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val context = LocalContext.current
    var resetTrigger by remember { mutableIntStateOf(0) }

    val selectedTemple = state.selectedMapTemple
    val visitedIds = remember(state.progressMap) {
        state.progressMap.filterValues { it.isVisited }.keys
    }
    val draftStops = state.draftStops
    val totalKm = remember(draftStops) { GeoUtils.totalRouteKm(draftStops) }
    val totalHours = remember(totalKm) { GeoUtils.formatDuration(GeoUtils.estimatedDriveHours(totalKm)) }
    val isInRoute = selectedTemple.id in state.draftTripStopIds

    Box(
        modifier = modifier
            .fillMaxSize()
            .testTag("map_screen"),
    ) {
        // Full-bleed interactive India Cartographic Map
        IndiaYatraMap(
            temples = state.temples,
            selectedTempleId = selectedTemple.id,
            activeRouteIds = state.draftTripStopIds,
            visitedIds = visitedIds,
            regionFilter = state.mapRegionFilter,
            showRoute = state.showTripRouteOnMap,
            resetTrigger = resetTrigger,
            onTempleTap = { onSelectTemple(it.id) },
            modifier = Modifier.fillMaxSize(),
        )

        // Top Overlay Controls
        Column(
            modifier = Modifier
                .align(Alignment.TopCenter)
                .fillMaxWidth()
                .statusBarsPadding()
                .padding(top = 10.dp),
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 14.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween,
            ) {
                Surface(
                    shape = RoundedCornerShape(16.dp),
                    color = MaterialTheme.colorScheme.surfaceContainerLowest.copy(alpha = 0.94f),
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
                    shadowElevation = 3.dp,
                ) {
                    Column(modifier = Modifier.padding(horizontal = 14.dp, vertical = 8.dp)) {
                        Text(
                            text = "India Yatra Map",
                            style = MaterialTheme.typography.titleLarge,
                            color = MaterialTheme.colorScheme.onSurface,
                        )
                        Text(
                            text = if (state.showTripRouteOnMap && draftStops.size >= 2) {
                                "${draftStops.size} stops • ~$totalKm km • $totalHours drive"
                            } else {
                                "Pinch to zoom • Tap any pin"
                            },
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.primary,
                        )
                    }
                }
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    Surface(
                        shape = CircleShape,
                        color = if (state.showTripRouteOnMap) {
                            MaterialTheme.colorScheme.secondary
                        } else {
                            MaterialTheme.colorScheme.surfaceContainerLowest.copy(alpha = 0.94f)
                        },
                        shadowElevation = 3.dp,
                    ) {
                        IconButton(
                            onClick = onToggleRouteVisibility,
                            modifier = Modifier.testTag("map_toggle_route_btn"),
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.Route,
                                contentDescription = "Toggle road trip route overlay",
                                tint = if (state.showTripRouteOnMap) {
                                    MaterialTheme.colorScheme.onSecondary
                                } else {
                                    MaterialTheme.colorScheme.onSurface
                                },
                            )
                        }
                    }
                    Surface(
                        shape = CircleShape,
                        color = MaterialTheme.colorScheme.surfaceContainerLowest.copy(alpha = 0.94f),
                        shadowElevation = 3.dp,
                    ) {
                        IconButton(
                            onClick = { resetTrigger++ },
                            modifier = Modifier.testTag("map_reset_btn"),
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.MyLocation,
                                contentDescription = "Reset map view",
                                tint = MaterialTheme.colorScheme.onSurface,
                            )
                        }
                    }
                }
            }

            Spacer(modifier = Modifier.height(8.dp))

            // Circuit Preset Chips
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState())
                    .padding(horizontal = 14.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                Region.entries.forEach { region ->
                    FilterChip(
                        selected = state.mapRegionFilter == region,
                        onClick = { onRegionChange(region) },
                        label = {
                            Text(
                                text = region.displayName,
                                style = MaterialTheme.typography.labelMedium,
                            )
                        },
                        shape = RoundedCornerShape(50),
                        colors = FilterChipDefaults.filterChipColors(
                            containerColor = MaterialTheme.colorScheme.surfaceContainerLowest.copy(alpha = 0.92f),
                            selectedContainerColor = MaterialTheme.colorScheme.primary,
                            selectedLabelColor = MaterialTheme.colorScheme.onPrimary,
                        ),
                    )
                }
            }
        }

        // Bottom Floating Preview Sheet
        Column(
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .fillMaxWidth()
                .padding(horizontal = 14.dp, vertical = 12.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            // Quick Circuit Load Pills
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                JyotirlingaCatalog.roadTripPresets.forEach { preset ->
                    Surface(
                        modifier = Modifier
                            .clickable { onLoadPreset(preset) }
                            .testTag("map_preset_${preset.id}"),
                        shape = RoundedCornerShape(50),
                        color = MaterialTheme.colorScheme.secondaryContainer.copy(alpha = 0.95f),
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.secondary.copy(alpha = 0.25f)),
                    ) {
                        Text(
                            text = preset.title,
                            style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.SemiBold),
                            color = MaterialTheme.colorScheme.onSecondaryContainer,
                            modifier = Modifier.padding(horizontal = 12.dp, vertical = 7.dp),
                        )
                    }
                }
            }

            // Legend Pill
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.Center,
            ) {
                Surface(
                    shape = RoundedCornerShape(50),
                    color = MaterialTheme.colorScheme.surfaceContainerLowest.copy(alpha = 0.92f),
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 5.dp),
                        horizontalArrangement = Arrangement.spacedBy(12.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        LegendDot(MaterialTheme.colorScheme.primary, "Selected")
                        LegendDot(MaterialTheme.colorScheme.secondary, "Route")
                        LegendDot(LiveEmerald, "Visited")
                        LegendDot(MaterialTheme.colorScheme.tertiary, "Shrine")
                    }
                }
            }

            // Selected Temple Card
            Surface(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { onOpenTempleDetail(selectedTemple.id) }
                    .testTag("map_selected_card"),
                shape = RoundedCornerShape(22.dp),
                color = MaterialTheme.colorScheme.surfaceContainerLowest,
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
                shadowElevation = 6.dp,
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(10.dp),
                    ) {
                        SequenceBadge(order = selectedTemple.order)
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = selectedTemple.name,
                                style = MaterialTheme.typography.headlineSmall,
                                color = MaterialTheme.colorScheme.onSurface,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                            )
                            Text(
                                text = "${selectedTemple.city}, ${selectedTemple.state}",
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                            )
                        }
                        LiveStatusBadge(status = selectedTemple.liveDarshan.status)
                    }

                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        text = selectedTemple.tagline,
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        maxLines = 2,
                        overflow = TextOverflow.Ellipsis,
                    )

                    Spacer(modifier = Modifier.height(10.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        FilledTonalButton(
                            onClick = { onToggleTempleInTrip(selectedTemple.id) },
                            shape = RoundedCornerShape(12.dp),
                            modifier = Modifier
                                .weight(1f)
                                .height(48.dp)
                                .testTag("map_toggle_stop_btn"),
                        ) {
                            Icon(
                                imageVector = if (isInRoute) Icons.Rounded.CheckCircle else Icons.Rounded.AddRoad,
                                contentDescription = null,
                                modifier = Modifier.size(17.dp),
                            )
                            Spacer(modifier = Modifier.width(5.dp))
                            Text(if (isInRoute) "In Route" else "Add Stop", maxLines = 1)
                        }
                        Button(
                            onClick = {
                                if (draftStops.size >= 2 && isInRoute) {
                                    GeoUtils.openMultiStopRouteInMaps(context, draftStops)
                                } else {
                                    GeoUtils.openTempleInMaps(context, selectedTemple)
                                }
                            },
                            shape = RoundedCornerShape(12.dp),
                            modifier = Modifier
                                .weight(1f)
                                .height(48.dp)
                                .testTag("map_open_google_maps_btn"),
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.Directions,
                                contentDescription = null,
                                modifier = Modifier.size(17.dp),
                            )
                            Spacer(modifier = Modifier.width(5.dp))
                            Text(
                                text = if (draftStops.size >= 2 && isInRoute) "Full Route" else "Navigate",
                                maxLines = 1,
                            )
                        }
                    }

                    Spacer(modifier = Modifier.height(6.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Text(
                            text = "Tap card for history, stays & portals",
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                        Text(
                            text = "Open Planner →",
                            style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold),
                            color = MaterialTheme.colorScheme.primary,
                            modifier = Modifier
                                .clickable(onClick = onOpenPlannerTab)
                                .padding(horizontal = 4.dp, vertical = 4.dp),
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun LegendDot(color: androidx.compose.ui.graphics.Color, label: String) {
    Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(4.dp),
    ) {
        Box(
            modifier = Modifier
                .size(8.dp)
                .background(color, CircleShape),
        )
        Text(
            text = label,
            style = MaterialTheme.typography.labelSmall,
            color = MaterialTheme.colorScheme.onSurface,
        )
    }
}

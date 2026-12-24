package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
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
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.OpenInNew
import androidx.compose.material.icons.rounded.AutoStories
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Flight
import androidx.compose.material.icons.rounded.GraphicEq
import androidx.compose.material.icons.rounded.Hotel
import androidx.compose.material.icons.rounded.Info
import androidx.compose.material.icons.rounded.LiveTv
import androidx.compose.material.icons.rounded.Pause
import androidx.compose.material.icons.rounded.PhotoLibrary
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.Schedule
import androidx.compose.material.icons.rounded.Speed
import androidx.compose.material.icons.rounded.Train
import androidx.compose.material.icons.rounded.WarningAmber
import androidx.compose.material.icons.rounded.DirectionsCar
import androidx.compose.material3.Button
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.audio.AudioPlaybackState
import com.example.model.BookingAvailability
import com.example.model.JyotirlingaTemple
import com.example.ui.components.LiveStatusBadge
import com.example.ui.components.OfficialPortalCard
import com.example.ui.theme.LiveEmerald
import com.example.ui.theme.WarningAmber
import com.example.util.GeoUtils

@Composable
fun OverviewTabContent(
    temple: JyotirlingaTemple,
    savedNote: String,
    onSaveNote: (String) -> Unit,
) {
    var noteDraft by remember(temple.id, savedNote) { mutableStateOf(savedNote) }

    DetailInfoCard(title = "Sacred Significance", icon = Icons.Rounded.AutoStories) {
        Text(
            text = temple.presidingDeityNote,
            style = MaterialTheme.typography.titleSmall,
            color = MaterialTheme.colorScheme.primary,
        )
        Spacer(modifier = Modifier.height(8.dp))
        Text(
            text = temple.historySummary,
            style = MaterialTheme.typography.bodyLarge,
            color = MaterialTheme.colorScheme.onSurface,
        )
    }

    DetailInfoCard(title = "Puranic Legend", icon = Icons.Rounded.Info) {
        Text(
            text = temple.legendStory,
            style = MaterialTheme.typography.bodyLarge,
            color = MaterialTheme.colorScheme.onSurface,
        )
    }

    DetailInfoCard(title = "Historical Highlights", icon = Icons.Rounded.CheckCircle) {
        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            temple.historicalHighlights.forEach { bullet ->
                Row(verticalAlignment = Alignment.Top) {
                    Text(
                        text = "•",
                        style = MaterialTheme.typography.titleMedium,
                        color = MaterialTheme.colorScheme.primary,
                        modifier = Modifier.padding(end = 8.dp),
                    )
                    Text(
                        text = bullet,
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurface,
                    )
                }
            }
        }
    }

    DetailInfoCard(title = "Personal Yatra Notes", icon = Icons.Rounded.AutoStories) {
        OutlinedTextField(
            value = noteDraft,
            onValueChange = { noteDraft = it },
            placeholder = { Text("Save priest contacts, locker gate, or reflections...") },
            minLines = 3,
            shape = RoundedCornerShape(14.dp),
            modifier = Modifier
                .fillMaxWidth()
                .testTag("personal_note_input"),
        )
        Spacer(modifier = Modifier.height(10.dp))
        FilledTonalButton(
            onClick = { onSaveNote(noteDraft) },
            shape = RoundedCornerShape(12.dp),
            modifier = Modifier
                .align(Alignment.End)
                .testTag("save_note_btn"),
        ) {
            Text("Save Note")
        }
    }
}

@Composable
fun TravelAndStayTabContent(temple: JyotirlingaTemple) {
    val context = LocalContext.current
    val guide = temple.travelGuide

    DetailInfoCard(title = "How to Reach", icon = Icons.Rounded.DirectionsCar) {
        TravelInfoRow(Icons.Rounded.Flight, "Nearest Airport", guide.nearestAirport)
        Spacer(modifier = Modifier.height(10.dp))
        TravelInfoRow(Icons.Rounded.Train, "Nearest Railway", guide.nearestRailway)
        Spacer(modifier = Modifier.height(10.dp))
        TravelInfoRow(Icons.Rounded.DirectionsCar, "Road Access", guide.roadAccess)
    }

    DetailInfoCard(title = "Timings, Aarti & Dress Code", icon = Icons.Rounded.Schedule) {
        KeyValueRow("Best Season", guide.bestSeason)
        Spacer(modifier = Modifier.height(8.dp))
        KeyValueRow("Darshan Hours", guide.darshanTimings)
        Spacer(modifier = Modifier.height(8.dp))
        KeyValueRow("Aarti Schedule", guide.aartiSchedule)
        Spacer(modifier = Modifier.height(8.dp))
        KeyValueRow("Dress Code", guide.dressCode)
        Spacer(modifier = Modifier.height(8.dp))
        KeyValueRow("Ideal Stay", guide.recommendedStayDays)
    }

    DetailInfoCard(title = "Bhaktanivas & Official Stays", icon = Icons.Rounded.Hotel) {
        Text(
            text = temple.bhaktanivas.summary,
            style = MaterialTheme.typography.bodyMedium,
            color = MaterialTheme.colorScheme.onSurface,
        )
        Spacer(modifier = Modifier.height(10.dp))
        temple.bhaktanivas.properties.forEach { prop ->
            Row(modifier = Modifier.padding(vertical = 3.dp), verticalAlignment = Alignment.Top) {
                Text("•", color = MaterialTheme.colorScheme.secondary, modifier = Modifier.padding(end = 8.dp))
                Text(prop, style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurface)
            }
        }
        Spacer(modifier = Modifier.height(10.dp))
        KeyValueRow("Approx. Tariff", temple.bhaktanivas.approxTariff)
        Spacer(modifier = Modifier.height(6.dp))
        Text(
            text = temple.bhaktanivas.checkInTips,
            style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
        )
        temple.bhaktanivas.bookingPortalUrl?.let { url ->
            Spacer(modifier = Modifier.height(12.dp))
            Button(
                onClick = { GeoUtils.openUrl(context, url) },
                shape = RoundedCornerShape(12.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .height(48.dp)
                    .testTag("bhaktanivas_booking_btn"),
            ) {
                Text(temple.bhaktanivas.bookingLabel)
                Spacer(modifier = Modifier.width(6.dp))
                Icon(Icons.AutoMirrored.Rounded.OpenInNew, contentDescription = null, modifier = Modifier.size(16.dp))
            }
        }
    }

    DetailInfoCard(title = "Nearby Sacred Places & Tips", icon = Icons.Rounded.Info) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            guide.nearbyPlaces.forEach { place ->
                Surface(
                    shape = RoundedCornerShape(50),
                    color = MaterialTheme.colorScheme.secondaryContainer,
                ) {
                    Text(
                        text = place,
                        style = MaterialTheme.typography.labelMedium,
                        color = MaterialTheme.colorScheme.onSecondaryContainer,
                        modifier = Modifier.padding(horizontal = 11.dp, vertical = 6.dp),
                    )
                }
            }
        }
        Spacer(modifier = Modifier.height(12.dp))
        guide.pilgrimTips.forEach { tip ->
            Row(modifier = Modifier.padding(vertical = 3.dp), verticalAlignment = Alignment.Top) {
                Text("✓", color = LiveEmerald, fontWeight = FontWeight.Bold, modifier = Modifier.padding(end = 8.dp))
                Text(tip, style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurface)
            }
        }
    }
}

@Composable
fun BookingAndLiveTabContent(temple: JyotirlingaTemple) {
    val context = LocalContext.current

    // Live Darshan Card
    DetailInfoCard(title = "Live Darshan Stream", icon = Icons.Rounded.LiveTv) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween,
        ) {
            LiveStatusBadge(status = temple.liveDarshan.status)
            Text(
                text = temple.liveDarshan.timingNote,
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                maxLines = 2,
                modifier = Modifier.padding(start = 10.dp).weight(1f),
            )
        }
        Spacer(modifier = Modifier.height(8.dp))
        Text(
            text = temple.liveDarshan.channelNote,
            style = MaterialTheme.typography.bodyMedium,
            color = MaterialTheme.colorScheme.onSurface,
        )
        temple.liveDarshan.streamUrl?.let { url ->
            Spacer(modifier = Modifier.height(12.dp))
            Button(
                onClick = { GeoUtils.openUrl(context, url) },
                shape = RoundedCornerShape(12.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .height(48.dp)
                    .testTag("open_live_darshan_btn"),
            ) {
                Icon(Icons.Rounded.LiveTv, contentDescription = null, modifier = Modifier.size(18.dp))
                Spacer(modifier = Modifier.width(8.dp))
                Text("Watch Official Live Darshan")
            }
        } ?: run {
            Spacer(modifier = Modifier.height(8.dp))
            Text(
                text = "This shrine currently prioritizes in-person sanctum darshan without a continuous official webcam feed.",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
            )
        }
    }

    // Abhishek & Puja Booking Card
    DetailInfoCard(title = "Abhishek & Seva Booking", icon = Icons.Rounded.CheckCircle) {
        Surface(
            shape = RoundedCornerShape(8.dp),
            color = when (temple.abhishekAvailability) {
                BookingAvailability.ONLINE_OFFICIAL -> LiveEmerald.copy(alpha = 0.14f)
                BookingAvailability.COUNTER_AND_PORTAL -> WarningAmber.copy(alpha = 0.16f)
                BookingAvailability.COUNTER_ONLY -> MaterialTheme.colorScheme.errorContainer
            },
        ) {
            Text(
                text = temple.abhishekAvailability.label,
                style = MaterialTheme.typography.labelMedium.copy(fontWeight = FontWeight.Bold),
                color = when (temple.abhishekAvailability) {
                    BookingAvailability.ONLINE_OFFICIAL -> LiveEmerald
                    BookingAvailability.COUNTER_AND_PORTAL -> WarningAmber
                    BookingAvailability.COUNTER_ONLY -> MaterialTheme.colorScheme.onErrorContainer
                },
                modifier = Modifier.padding(horizontal = 10.dp, vertical = 5.dp),
            )
        }
        Spacer(modifier = Modifier.height(10.dp))
        temple.abhishekRituals.forEach { ritual ->
            Row(modifier = Modifier.padding(vertical = 3.dp), verticalAlignment = Alignment.Top) {
                Text("•", color = MaterialTheme.colorScheme.primary, modifier = Modifier.padding(end = 8.dp))
                Text(ritual, style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurface)
            }
        }
        Spacer(modifier = Modifier.height(10.dp))
        Surface(
            shape = RoundedCornerShape(12.dp),
            color = MaterialTheme.colorScheme.tertiaryContainer.copy(alpha = 0.55f),
        ) {
            Row(
                modifier = Modifier.padding(12.dp),
                verticalAlignment = Alignment.Top,
            ) {
                Icon(
                    imageVector = Icons.Rounded.WarningAmber,
                    contentDescription = null,
                    tint = MaterialTheme.colorScheme.onTertiaryContainer,
                    modifier = Modifier.size(18.dp),
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = temple.abhishekNotice,
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onTertiaryContainer,
                )
            }
        }
        temple.abhishekBookingUrl?.let { url ->
            Spacer(modifier = Modifier.height(12.dp))
            Button(
                onClick = { GeoUtils.openUrl(context, url) },
                shape = RoundedCornerShape(12.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .height(48.dp)
                    .testTag("abhishek_booking_btn"),
            ) {
                Text("Open Abhishek Booking Portal")
                Spacer(modifier = Modifier.width(6.dp))
                Icon(Icons.AutoMirrored.Rounded.OpenInNew, contentDescription = null, modifier = Modifier.size(16.dp))
            }
        }
    }

    // Verified Trust & Government Links
    Text(
        text = "VERIFIED PORTALS",
        style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.Bold),
        color = MaterialTheme.colorScheme.primary,
        modifier = Modifier.padding(top = 4.dp),
    )
    temple.extraPortals.forEach { portal ->
        OfficialPortalCard(
            title = portal.label,
            subtitle = portal.description,
            url = portal.url,
            isOfficialTrust = portal.isOfficialTrust,
            onClick = { GeoUtils.openUrl(context, portal.url) },
        )
    }
}

@Composable
fun AudioAndGalleryTabContent(
    temple: JyotirlingaTemple,
    audioState: AudioPlaybackState,
    onPlayChapter: (Int) -> Unit,
    onTogglePlayPause: () -> Unit,
    onCycleSpeed: () -> Unit,
    onOpenPhoto: (Int) -> Unit,
) {
    val isThisTempleActive = audioState.activeTempleId == temple.id

    // Photo Gallery Strip
    DetailInfoCard(title = "Photo Gallery", icon = Icons.Rounded.PhotoLibrary) {
        Text(
            text = "Tap any photo to open the full-screen swipeable viewer with pinch-to-zoom.",
            style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
        )
        Spacer(modifier = Modifier.height(10.dp))
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(10.dp),
        ) {
            temple.gallery.forEachIndexed { index, item ->
                Box(
                    modifier = Modifier
                        .width(210.dp)
                        .height(150.dp)
                        .clip(RoundedCornerShape(14.dp))
                        .clickable { onOpenPhoto(index) }
                        .testTag("gallery_thumb_${temple.id}_$index"),
                ) {
                    Image(
                        painter = painterResource(id = item.imageRes),
                        contentDescription = item.caption,
                        contentScale = ContentScale.Crop,
                        modifier = Modifier.fillMaxSize(),
                    )
                    Box(
                        modifier = Modifier
                            .fillMaxSize()
                            .background(
                                Brush.verticalGradient(
                                    0.45f to Color.Transparent,
                                    1.0f to Color(0xCC160F0B),
                                ),
                            ),
                    )
                    Column(
                        modifier = Modifier
                            .align(Alignment.BottomStart)
                            .padding(10.dp),
                    ) {
                        Text(
                            text = item.tag.uppercase(),
                            style = MaterialTheme.typography.labelSmall,
                            color = Color(0xFFFFD89E),
                        )
                        Text(
                            text = item.title,
                            style = MaterialTheme.typography.titleSmall,
                            color = Color.White,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis,
                        )
                    }
                }
            }
        }
    }

    // Audio Guide Chapters
    DetailInfoCard(title = "Narrated Audio Guide", icon = Icons.Rounded.GraphicEq) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween,
        ) {
            Text(
                text = if (audioState.isTranscriptFallback) {
                    "Transcript reading mode (offline)"
                } else {
                    "Offline spoken narration (${temple.audioChapters.size} chapters)"
                },
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                modifier = Modifier.weight(1f),
            )
            OutlinedButton(
                onClick = onCycleSpeed,
                shape = RoundedCornerShape(50),
                modifier = Modifier.testTag("audio_speed_btn"),
            ) {
                Icon(Icons.Rounded.Speed, contentDescription = null, modifier = Modifier.size(16.dp))
                Spacer(modifier = Modifier.width(4.dp))
                Text("${audioState.speechRate}×", style = MaterialTheme.typography.labelMedium)
            }
        }
        Spacer(modifier = Modifier.height(10.dp))

        Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
            temple.audioChapters.forEachIndexed { idx, chapter ->
                val isCurrent = isThisTempleActive && audioState.currentChapterIndex == idx
                val isPlayingThis = isCurrent && audioState.isPlaying

                Surface(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable {
                            if (isCurrent) onTogglePlayPause() else onPlayChapter(idx)
                        }
                        .testTag("audio_chapter_${temple.id}_$idx"),
                    shape = RoundedCornerShape(14.dp),
                    color = if (isCurrent) {
                        MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.5f)
                    } else {
                        MaterialTheme.colorScheme.surfaceContainerLow
                    },
                    border = BorderStroke(
                        1.dp,
                        if (isCurrent) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.outlineVariant,
                    ),
                ) {
                    Column(modifier = Modifier.padding(12.dp)) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Surface(
                                modifier = Modifier.size(40.dp),
                                shape = CircleShape,
                                color = if (isPlayingThis) {
                                    MaterialTheme.colorScheme.primary
                                } else {
                                    MaterialTheme.colorScheme.surfaceContainerLowest
                                },
                            ) {
                                Box(contentAlignment = Alignment.Center) {
                                    Icon(
                                        imageVector = if (isPlayingThis) Icons.Rounded.Pause else Icons.Rounded.PlayArrow,
                                        contentDescription = if (isPlayingThis) "Pause chapter" else "Play chapter",
                                        tint = if (isPlayingThis) {
                                            MaterialTheme.colorScheme.onPrimary
                                        } else {
                                            MaterialTheme.colorScheme.primary
                                        },
                                    )
                                }
                            }
                            Spacer(modifier = Modifier.width(12.dp))
                            Column(modifier = Modifier.weight(1f)) {
                                Text(
                                    text = "Chapter ${chapter.number} • ${chapter.durationEstimate}",
                                    style = MaterialTheme.typography.labelSmall,
                                    color = MaterialTheme.colorScheme.primary,
                                )
                                Text(
                                    text = chapter.title,
                                    style = MaterialTheme.typography.titleSmall,
                                    color = MaterialTheme.colorScheme.onSurface,
                                )
                            }
                        }
                        if (isCurrent) {
                            Spacer(modifier = Modifier.height(8.dp))
                            LinearProgressIndicator(
                                progress = { audioState.progress },
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(4.dp)
                                    .clip(RoundedCornerShape(4.dp)),
                            )
                        }
                        Spacer(modifier = Modifier.height(8.dp))
                        Text(
                            text = chapter.script,
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                            maxLines = if (isCurrent) Int.MAX_VALUE else 3,
                            overflow = TextOverflow.Ellipsis,
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun DetailInfoCard(
    title: String,
    icon: ImageVector,
    content: @Composable androidx.compose.foundation.layout.ColumnScope.() -> Unit,
) {
    Surface(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(18.dp),
        color = MaterialTheme.colorScheme.surfaceContainerLowest,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(
                    imageVector = icon,
                    contentDescription = null,
                    tint = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.size(19.dp),
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = title,
                    style = MaterialTheme.typography.headlineSmall,
                    color = MaterialTheme.colorScheme.onSurface,
                )
            }
            Spacer(modifier = Modifier.height(10.dp))
            content()
        }
    }
}

@Composable
private fun TravelInfoRow(icon: ImageVector, label: String, value: String) {
    Row(verticalAlignment = Alignment.Top) {
        Surface(
            modifier = Modifier.size(34.dp),
            shape = CircleShape,
            color = MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.65f),
        ) {
            Box(contentAlignment = Alignment.Center) {
                Icon(
                    imageVector = icon,
                    contentDescription = null,
                    tint = MaterialTheme.colorScheme.onPrimaryContainer,
                    modifier = Modifier.size(17.dp),
                )
            }
        }
        Spacer(modifier = Modifier.width(10.dp))
        Column(modifier = Modifier.weight(1f)) {
            Text(
                text = label,
                style = MaterialTheme.typography.labelMedium,
                color = MaterialTheme.colorScheme.primary,
            )
            Text(
                text = value,
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurface,
            )
        }
    }
}

@Composable
private fun KeyValueRow(label: String, value: String) {
    Column {
        Text(
            text = label,
            style = MaterialTheme.typography.labelMedium,
            color = MaterialTheme.colorScheme.primary,
        )
        Text(
            text = value,
            style = MaterialTheme.typography.bodyMedium,
            color = MaterialTheme.colorScheme.onSurface,
        )
    }
}

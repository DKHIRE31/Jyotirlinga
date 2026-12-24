package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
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
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.BookmarkBorder
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.Headphones
import androidx.compose.material.icons.rounded.LocationOn
import androidx.compose.material.icons.rounded.Map
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material.icons.rounded.SearchOff
import androidx.compose.material.icons.rounded.TempleHindu
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.R
import com.example.data.JyotirlingaCatalog
import com.example.model.JyotirlingaTemple
import com.example.model.LiveDarshanStatus
import com.example.model.Region
import com.example.model.TempleProgress
import com.example.ui.components.LiveStatusBadge
import com.example.ui.components.SacredEmptyState
import com.example.ui.components.SectionHeader
import com.example.ui.components.SequenceBadge
import com.example.ui.theme.DisplaySerif
import com.example.ui.theme.HeroScrimBottom
import com.example.ui.theme.HeroScrimTop
import com.example.ui.theme.LiveEmerald
import com.example.viewmodel.MainUiState

@Composable
fun ExploreScreen(
    state: MainUiState,
    onSearchChange: (String) -> Unit,
    onRegionChange: (Region) -> Unit,
    onTempleClick: (String) -> Unit,
    onToggleBookmark: (String) -> Unit,
    onQuickAudioPlay: (JyotirlingaTemple) -> Unit,
    onOpenMapTab: () -> Unit,
    onOpenLiveTab: () -> Unit,
    modifier: Modifier = Modifier,
) {
    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .testTag("explore_screen"),
        contentPadding = PaddingValues(bottom = 110.dp),
    ) {
        // Editorial Full-Bleed Hero Header
        item(key = "hero") {
            ExploreHeroBanner(
                visitedCount = state.visitedCount,
                liveCount = JyotirlingaCatalog.liveDarshanCount,
                onOpenMapTab = onOpenMapTab,
                onOpenLiveTab = onOpenLiveTab,
            )
        }

        // Search Field
        item(key = "search_bar") {
            Spacer(modifier = Modifier.height(16.dp))
            OutlinedTextField(
                value = state.searchQuery,
                onValueChange = onSearchChange,
                placeholder = {
                    Text(
                        text = "Search temple, city, or state...",
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                    )
                },
                leadingIcon = {
                    Icon(
                        imageVector = Icons.Rounded.Search,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.primary,
                    )
                },
                trailingIcon = {
                    if (state.searchQuery.isNotEmpty()) {
                        IconButton(onClick = { onSearchChange("") }) {
                            Icon(
                                imageVector = Icons.Rounded.Close,
                                contentDescription = "Clear search",
                            )
                        }
                    }
                },
                singleLine = true,
                shape = RoundedCornerShape(16.dp),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedBorderColor = MaterialTheme.colorScheme.primary,
                    unfocusedBorderColor = MaterialTheme.colorScheme.outlineVariant,
                    focusedContainerColor = MaterialTheme.colorScheme.surfaceContainerLowest,
                    unfocusedContainerColor = MaterialTheme.colorScheme.surfaceContainerLowest,
                ),
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp)
                    .testTag("explore_search_input"),
            )
        }

        // Region Filter Strip
        item(key = "region_filters") {
            Spacer(modifier = Modifier.height(12.dp))
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState())
                    .padding(horizontal = 16.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                Region.entries.forEach { region ->
                    val selected = state.selectedRegion == region
                    FilterChip(
                        selected = selected,
                        onClick = { onRegionChange(region) },
                        label = {
                            Text(
                                text = region.displayName,
                                style = MaterialTheme.typography.labelLarge,
                            )
                        },
                        shape = RoundedCornerShape(50),
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = MaterialTheme.colorScheme.primary,
                            selectedLabelColor = MaterialTheme.colorScheme.onPrimary,
                        ),
                        modifier = Modifier.testTag("region_chip_${region.name.lowercase()}"),
                    )
                }
            }
        }

        // Section Heading
        item(key = "list_heading") {
            Spacer(modifier = Modifier.height(18.dp))
            SectionHeader(
                eyebrow = "Dwadasha Jyotirlinga",
                title = if (state.selectedRegion == Region.ALL) {
                    "The Twelve Sacred Shrines"
                } else {
                    "${state.selectedRegion.displayName} India Shrines"
                },
                trailing = {
                    Text(
                        text = "${state.filteredTemples.size} shrines",
                        style = MaterialTheme.typography.labelMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                    )
                },
                modifier = Modifier.padding(horizontal = 16.dp),
            )
            Spacer(modifier = Modifier.height(12.dp))
        }

        if (state.filteredTemples.isEmpty()) {
            item(key = "empty_search") {
                SacredEmptyState(
                    icon = Icons.Rounded.SearchOff,
                    title = "No matching shrines",
                    description = "Try clearing your search or selecting 'All' regions to explore all 12 Jyotirlingas.",
                )
            }
        } else {
            items(
                items = state.filteredTemples,
                key = { it.id },
            ) { temple ->
                val progress = state.progressMap[temple.id]
                JyotirlingaCard(
                    temple = temple,
                    progress = progress,
                    isAudioActive = state.audioState.activeTempleId == temple.id && state.audioState.isPlaying,
                    onClick = { onTempleClick(temple.id) },
                    onToggleBookmark = { onToggleBookmark(temple.id) },
                    onPlayAudio = { onQuickAudioPlay(temple) },
                    modifier = Modifier.padding(horizontal = 16.dp, vertical = 7.dp),
                )
            }
        }

        // Dwadasha Jyotirlinga Stotram Invocation Footer
        item(key = "stotram_footer") {
            Spacer(modifier = Modifier.height(20.dp))
            Surface(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp),
                shape = RoundedCornerShape(20.dp),
                color = MaterialTheme.colorScheme.surfaceContainerLow,
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
            ) {
                Column(
                    modifier = Modifier.padding(20.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                ) {
                    Icon(
                        imageVector = Icons.Rounded.TempleHindu,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.primary,
                        modifier = Modifier.size(24.dp),
                    )
                    Spacer(modifier = Modifier.height(8.dp))
                    Text(
                        text = "DWADASHA JYOTIRLINGA STOTRAM",
                        style = MaterialTheme.typography.labelSmall.copy(letterSpacing = 1.6.sp),
                        color = MaterialTheme.colorScheme.primary,
                    )
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        text = JyotirlingaCatalog.stotramInvocation,
                        style = MaterialTheme.typography.titleLarge.copy(
                            fontFamily = DisplaySerif,
                            fontStyle = FontStyle.Italic,
                            lineHeight = 28.sp,
                        ),
                        color = MaterialTheme.colorScheme.onSurface,
                        textAlign = TextAlign.Center,
                    )
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        text = "All official booking portals and live darshan streams are verified trust/government links.",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        textAlign = TextAlign.Center,
                    )
                }
            }
        }
    }
}

@Composable
private fun ExploreHeroBanner(
    visitedCount: Int,
    liveCount: Int,
    onOpenMapTab: () -> Unit,
    onOpenLiveTab: () -> Unit,
) {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(310.dp),
    ) {
        Image(
            painter = painterResource(id = R.drawable.img_hero_jyotirlinga),
            contentDescription = "Sacred Jyotirlinga temple at golden dawn beside calm waters",
            contentScale = ContentScale.Crop,
            modifier = Modifier.fillMaxSize(),
        )
        // Rich atmospheric top + bottom scrim
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(
                    Brush.verticalGradient(
                        0.0f to HeroScrimTop,
                        0.45f to Color.Transparent,
                        0.72f to Color(0x99160F0B),
                        1.0f to HeroScrimBottom,
                    ),
                ),
        )
        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
                .padding(horizontal = 20.dp, vertical = 18.dp),
            verticalArrangement = Arrangement.SpaceBetween,
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Surface(
                    shape = RoundedCornerShape(50),
                    color = Color(0x991A100B),
                ) {
                    Text(
                        text = "SACRED PILGRIMAGE ATLAS",
                        style = MaterialTheme.typography.labelSmall.copy(
                            letterSpacing = 1.4.sp,
                            fontWeight = FontWeight.Bold,
                        ),
                        color = Color(0xFFFFDFB5),
                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp),
                    )
                }
                LiveStatusBadge(
                    status = LiveDarshanStatus.LIVE_24X7,
                    onDarkBackground = true,
                    modifier = Modifier.clickable(onClick = onOpenLiveTab),
                )
            }

            Column {
                Text(
                    text = "Twelve Pillars\nof Eternal Light",
                    style = MaterialTheme.typography.displayMedium.copy(
                        fontSize = 36.sp,
                        lineHeight = 40.sp,
                    ),
                    color = Color(0xFFFFF8F0),
                )
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = "History, travel guides, official abhishek & bhaktanivas portals, audio guides, and road trip routes.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = Color(0xE6F5EADF),
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis,
                )
                Spacer(modifier = Modifier.height(14.dp))
                Row(
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    HeroStatPill(
                        label = "$visitedCount/12 Visited",
                        icon = Icons.Rounded.CheckCircle,
                        onClick = onOpenMapTab,
                    )
                    HeroStatPill(
                        label = "$liveCount Live Feeds",
                        icon = Icons.Rounded.Headphones,
                        onClick = onOpenLiveTab,
                    )
                    HeroStatPill(
                        label = "Map Route",
                        icon = Icons.Rounded.Map,
                        onClick = onOpenMapTab,
                    )
                }
            }
        }
    }
}

@Composable
private fun HeroStatPill(
    label: String,
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    onClick: () -> Unit,
) {
    Surface(
        modifier = Modifier.clickable(onClick = onClick),
        shape = RoundedCornerShape(50),
        color = Color(0x99261812),
        border = BorderStroke(1.dp, Color(0x55FFDDB8)),
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(5.dp),
        ) {
            Icon(
                imageVector = icon,
                contentDescription = null,
                tint = Color(0xFFF4A843),
                modifier = Modifier.size(14.dp),
            )
            Text(
                text = label,
                style = MaterialTheme.typography.labelSmall.copy(fontWeight = FontWeight.SemiBold),
                color = Color(0xFFFFF8F0),
            )
        }
    }
}

@Composable
private fun JyotirlingaCard(
    temple: JyotirlingaTemple,
    progress: TempleProgress?,
    isAudioActive: Boolean,
    onClick: () -> Unit,
    onToggleBookmark: () -> Unit,
    onPlayAudio: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val isVisited = progress?.isVisited == true
    val isBookmarked = progress?.isBookmarked == true

    Surface(
        modifier = modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .testTag("temple_card_${temple.id}"),
        shape = RoundedCornerShape(20.dp),
        color = MaterialTheme.colorScheme.surfaceContainerLowest,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
        tonalElevation = 1.dp,
    ) {
        Column {
            // Image strip with overlays
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(158.dp)
                    .clip(RoundedCornerShape(topStart = 20.dp, topEnd = 20.dp)),
            ) {
                Image(
                    painter = painterResource(id = temple.heroImageRes),
                    contentDescription = "${temple.name} Jyotirlinga temple in ${temple.city}, ${temple.state}",
                    contentScale = ContentScale.Crop,
                    modifier = Modifier.fillMaxSize(),
                )
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(
                            Brush.verticalGradient(
                                0.0f to Color(0x55160F0B),
                                0.55f to Color.Transparent,
                                1.0f to Color(0xCC160F0B),
                            ),
                        ),
                )
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(12.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    SequenceBadge(
                        order = temple.order,
                        containerColor = Color(0xCC1F110B),
                        contentColor = Color(0xFFFFD89E),
                    )
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp),
                    ) {
                        if (temple.liveDarshan.status == LiveDarshanStatus.LIVE_24X7 ||
                            temple.liveDarshan.status == LiveDarshanStatus.SEASONAL
                        ) {
                            LiveStatusBadge(
                                status = temple.liveDarshan.status,
                                onDarkBackground = true,
                            )
                        }
                        if (isVisited) {
                            Surface(shape = CircleShape, color = LiveEmerald) {
                                Icon(
                                    imageVector = Icons.Rounded.CheckCircle,
                                    contentDescription = "Visited",
                                    tint = Color.White,
                                    modifier = Modifier
                                        .padding(4.dp)
                                        .size(16.dp),
                                )
                            }
                        }
                    }
                }
                Column(
                    modifier = Modifier
                        .align(Alignment.BottomStart)
                        .padding(horizontal = 14.dp, vertical = 10.dp),
                ) {
                    Text(
                        text = temple.stotramLine,
                        style = MaterialTheme.typography.labelMedium.copy(
                            fontFamily = DisplaySerif,
                            fontStyle = FontStyle.Italic,
                            fontSize = 13.5.sp,
                        ),
                        color = Color(0xFFFFDFB5),
                    )
                    Text(
                        text = temple.name,
                        style = MaterialTheme.typography.headlineMedium,
                        color = Color(0xFFFFF8F0),
                    )
                }
            }

            // Content body
            Column(modifier = Modifier.padding(horizontal = 14.dp, vertical = 12.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Icon(
                        imageVector = Icons.Rounded.LocationOn,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.primary,
                        modifier = Modifier.size(15.dp),
                    )
                    Spacer(modifier = Modifier.width(4.dp))
                    Text(
                        text = "${temple.city}, ${temple.state}",
                        style = MaterialTheme.typography.labelLarge,
                        color = MaterialTheme.colorScheme.onSurface,
                        modifier = Modifier.weight(1f),
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                    )
                    Surface(
                        shape = RoundedCornerShape(8.dp),
                        color = MaterialTheme.colorScheme.secondaryContainer,
                    ) {
                        Text(
                            text = temple.region.displayName,
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.onSecondaryContainer,
                            modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp),
                        )
                    }
                }
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = temple.tagline,
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis,
                )
                Spacer(modifier = Modifier.height(6.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween,
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        modifier = Modifier
                            .clip(RoundedCornerShape(50))
                            .clickable(onClick = onPlayAudio)
                            .padding(end = 10.dp, top = 6.dp, bottom = 6.dp)
                            .testTag("quick_audio_${temple.id}"),
                    ) {
                        Surface(
                            modifier = Modifier.size(30.dp),
                            shape = CircleShape,
                            color = if (isAudioActive) {
                                MaterialTheme.colorScheme.primary
                            } else {
                                MaterialTheme.colorScheme.primaryContainer
                            },
                        ) {
                            Box(contentAlignment = Alignment.Center) {
                                Icon(
                                    imageVector = Icons.Rounded.Headphones,
                                    contentDescription = "Play audio guide for ${temple.name}",
                                    tint = if (isAudioActive) {
                                        MaterialTheme.colorScheme.onPrimary
                                    } else {
                                        MaterialTheme.colorScheme.onPrimaryContainer
                                    },
                                    modifier = Modifier.size(16.dp),
                                )
                            }
                        }
                        Spacer(modifier = Modifier.width(8.dp))
                        Text(
                            text = if (isAudioActive) "Playing guide..." else "${temple.audioChapters.size} audio chapters • ${temple.gallery.size} photos",
                            style = MaterialTheme.typography.labelMedium,
                            color = if (isAudioActive) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                    }
                    IconButton(
                        onClick = onToggleBookmark,
                        modifier = Modifier.testTag("bookmark_btn_${temple.id}"),
                    ) {
                        Icon(
                            imageVector = if (isBookmarked) Icons.Rounded.Bookmark else Icons.Rounded.BookmarkBorder,
                            contentDescription = if (isBookmarked) "Remove bookmark" else "Bookmark temple",
                            tint = if (isBookmarked) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                    }
                }
            }
        }
    }
}

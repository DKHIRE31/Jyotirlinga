package com.example.ui.screens

import androidx.compose.animation.AnimatedContent
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectTransformGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.AddRoad
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.BookmarkBorder
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.Directions
import androidx.compose.material.icons.rounded.LocationOn
import androidx.compose.material.icons.rounded.RadioButtonUnchecked
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.PrimaryScrollableTabRow
import androidx.compose.material3.Surface
import androidx.compose.material3.Tab
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import com.example.audio.AudioPlaybackState
import com.example.model.JyotirlingaTemple
import com.example.model.PhotoGalleryItem
import com.example.model.TempleProgress
import com.example.ui.components.LiveStatusBadge
import com.example.ui.components.SequenceBadge
import com.example.ui.theme.DisplaySerif
import com.example.ui.theme.HeroScrimBottom
import com.example.ui.theme.LiveEmerald
import com.example.util.GeoUtils

private val detailTabs = listOf("Overview", "Travel & Stay", "Booking & Live", "Audio & Gallery")

@Composable
fun TempleDetailScreen(
    temple: JyotirlingaTemple,
    progress: TempleProgress?,
    isInDraftTrip: Boolean,
    audioState: AudioPlaybackState,
    onBack: () -> Unit,
    onToggleVisited: () -> Unit,
    onToggleBookmark: () -> Unit,
    onToggleTripStop: () -> Unit,
    onSaveNote: (String) -> Unit,
    onPlayChapter: (Int) -> Unit,
    onTogglePlayPause: () -> Unit,
    onCycleSpeed: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val context = LocalContext.current
    var selectedTab by remember { mutableIntStateOf(0) }
    var galleryLightboxIndex by remember { mutableStateOf<Int?>(null) }

    val isVisited = progress?.isVisited == true
    val isBookmarked = progress?.isBookmarked == true

    Box(modifier = modifier.fillMaxSize().background(MaterialTheme.colorScheme.background)) {
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .testTag("temple_detail_screen"),
            contentPadding = PaddingValues(bottom = 112.dp),
        ) {
            // Full-bleed Hero Image Header
            item(key = "detail_hero") {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(300.dp),
                ) {
                    Image(
                        painter = painterResource(id = temple.heroImageRes),
                        contentDescription = "${temple.name} Jyotirlinga",
                        contentScale = ContentScale.Crop,
                        modifier = Modifier
                            .fillMaxSize()
                            .clickable { galleryLightboxIndex = 0 },
                    )
                    Box(
                        modifier = Modifier
                            .fillMaxSize()
                            .background(
                                Brush.verticalGradient(
                                    0.0f to Color(0x88160F0B),
                                    0.42f to Color.Transparent,
                                    0.72f to Color(0x99160F0B),
                                    1.0f to HeroScrimBottom,
                                ),
                            ),
                    )
                    // Top Bar Actions
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .statusBarsPadding()
                            .padding(horizontal = 8.dp, vertical = 8.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Surface(
                            shape = CircleShape,
                            color = Color(0x88160F0B),
                        ) {
                            IconButton(
                                onClick = onBack,
                                modifier = Modifier.testTag("detail_back_button"),
                            ) {
                                Icon(
                                    imageVector = Icons.AutoMirrored.Rounded.ArrowBack,
                                    contentDescription = "Navigate back",
                                    tint = Color.White,
                                )
                            }
                        }
                        Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                            Surface(
                                shape = CircleShape,
                                color = Color(0x88160F0B),
                            ) {
                                IconButton(
                                    onClick = onToggleVisited,
                                    modifier = Modifier.testTag("detail_visited_button"),
                                ) {
                                    Icon(
                                        imageVector = if (isVisited) Icons.Rounded.CheckCircle else Icons.Rounded.RadioButtonUnchecked,
                                        contentDescription = "Toggle visited status",
                                        tint = if (isVisited) Color(0xFF4FD18B) else Color.White,
                                    )
                                }
                            }
                            Surface(
                                shape = CircleShape,
                                color = Color(0x88160F0B),
                            ) {
                                IconButton(
                                    onClick = onToggleBookmark,
                                    modifier = Modifier.testTag("detail_bookmark_button"),
                                ) {
                                    Icon(
                                        imageVector = if (isBookmarked) Icons.Rounded.Bookmark else Icons.Rounded.BookmarkBorder,
                                        contentDescription = "Toggle bookmark",
                                        tint = if (isBookmarked) Color(0xFFF4A843) else Color.White,
                                    )
                                }
                            }
                        }
                    }

                    // Bottom Title Overlay
                    Column(
                        modifier = Modifier
                            .align(Alignment.BottomStart)
                            .padding(horizontal = 18.dp, vertical = 16.dp),
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                        ) {
                            SequenceBadge(
                                order = temple.order,
                                containerColor = Color(0xCCF4A843),
                                contentColor = Color(0xFF281500),
                            )
                            LiveStatusBadge(
                                status = temple.liveDarshan.status,
                                onDarkBackground = true,
                            )
                        }
                        Spacer(modifier = Modifier.height(8.dp))
                        Text(
                            text = temple.stotramLine,
                            style = MaterialTheme.typography.titleMedium.copy(
                                fontFamily = DisplaySerif,
                                fontStyle = FontStyle.Italic,
                                fontSize = 15.sp,
                            ),
                            color = Color(0xFFFFDFB5),
                        )
                        Text(
                            text = temple.name,
                            style = MaterialTheme.typography.displaySmall.copy(fontSize = 34.sp),
                            color = Color(0xFFFFF8F0),
                        )
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Icon(
                                imageVector = Icons.Rounded.LocationOn,
                                contentDescription = null,
                                tint = Color(0xFFF4A843),
                                modifier = Modifier.size(15.dp),
                            )
                            Spacer(modifier = Modifier.width(4.dp))
                            Text(
                                text = "${temple.city}, ${temple.state} • ${temple.architectureStyle}",
                                style = MaterialTheme.typography.bodySmall,
                                color = Color(0xE6F5EADF),
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                            )
                        }
                    }
                }
            }

            // Primary Quick Actions Strip
            item(key = "quick_actions") {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp, vertical = 12.dp),
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                ) {
                    Button(
                        onClick = { GeoUtils.openTempleInMaps(context, temple) },
                        shape = RoundedCornerShape(14.dp),
                        modifier = Modifier
                            .weight(1f)
                            .height(48.dp)
                            .testTag("detail_directions_btn"),
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.Directions,
                            contentDescription = null,
                            modifier = Modifier.size(18.dp),
                        )
                        Spacer(modifier = Modifier.width(6.dp))
                        Text("Navigate", maxLines = 1)
                    }
                    FilledTonalButton(
                        onClick = onToggleTripStop,
                        shape = RoundedCornerShape(14.dp),
                        colors = ButtonDefaults.filledTonalButtonColors(
                            containerColor = if (isInDraftTrip) {
                                LiveEmerald.copy(alpha = 0.16f)
                            } else {
                                MaterialTheme.colorScheme.secondaryContainer
                            },
                            contentColor = if (isInDraftTrip) {
                                LiveEmerald
                            } else {
                                MaterialTheme.colorScheme.onSecondaryContainer
                            },
                        ),
                        modifier = Modifier
                            .weight(1f)
                            .height(48.dp)
                            .testTag("detail_add_trip_btn"),
                    ) {
                        Icon(
                            imageVector = if (isInDraftTrip) Icons.Rounded.CheckCircle else Icons.Rounded.AddRoad,
                            contentDescription = null,
                            modifier = Modifier.size(18.dp),
                        )
                        Spacer(modifier = Modifier.width(6.dp))
                        Text(if (isInDraftTrip) "In Route" else "Add to Trip", maxLines = 1)
                    }
                }
            }

            // Scrollable Tab Bar
            item(key = "tabs") {
                PrimaryScrollableTabRow(
                    selectedTabIndex = selectedTab,
                    containerColor = MaterialTheme.colorScheme.background,
                    edgePadding = 16.dp,
                ) {
                    detailTabs.forEachIndexed { idx, label ->
                        Tab(
                            selected = selectedTab == idx,
                            onClick = { selectedTab = idx },
                            text = {
                                Text(
                                    text = label,
                                    style = MaterialTheme.typography.labelLarge.copy(
                                        fontWeight = if (selectedTab == idx) FontWeight.Bold else FontWeight.Medium,
                                    ),
                                    maxLines = 1,
                                )
                            },
                            modifier = Modifier.testTag("detail_tab_$idx"),
                        )
                    }
                }
                Spacer(modifier = Modifier.height(14.dp))
            }

            // Tab Body
            item(key = "tab_content_$selectedTab") {
                AnimatedContent(
                    targetState = selectedTab,
                    label = "detail_tab_switch",
                ) { tab ->
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 16.dp),
                        verticalArrangement = Arrangement.spacedBy(14.dp),
                    ) {
                        when (tab) {
                            0 -> OverviewTabContent(
                                temple = temple,
                                savedNote = progress?.personalNote.orEmpty(),
                                onSaveNote = onSaveNote,
                            )
                            1 -> TravelAndStayTabContent(temple = temple)
                            2 -> BookingAndLiveTabContent(temple = temple)
                            3 -> AudioAndGalleryTabContent(
                                temple = temple,
                                audioState = audioState,
                                onPlayChapter = onPlayChapter,
                                onTogglePlayPause = onTogglePlayPause,
                                onCycleSpeed = onCycleSpeed,
                                onOpenPhoto = { index -> galleryLightboxIndex = index },
                            )
                        }
                    }
                }
            }
        }

        // Full-Screen Swipeable Photo Gallery Lightbox
        galleryLightboxIndex?.let { startIndex ->
            PhotoGalleryLightboxDialog(
                photos = temple.gallery,
                initialIndex = startIndex,
                templeName = temple.name,
                onDismiss = { galleryLightboxIndex = null },
            )
        }
    }
}

@Composable
private fun PhotoGalleryLightboxDialog(
    photos: List<PhotoGalleryItem>,
    initialIndex: Int,
    templeName: String,
    onDismiss: () -> Unit,
) {
    Dialog(
        onDismissRequest = onDismiss,
        properties = DialogProperties(usePlatformDefaultWidth = false),
    ) {
        val pagerState = rememberPagerState(initialPage = initialIndex, pageCount = { photos.size })
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(Color(0xFF0E0907)),
        ) {
            HorizontalPager(
                state = pagerState,
                modifier = Modifier.fillMaxSize(),
            ) { page ->
                val item = photos[page]
                var scale by remember(page) { mutableFloatStateOf(1f) }
                var offset by remember(page) { mutableStateOf(Offset.Zero) }

                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .pointerInput(Unit) {
                            detectTransformGestures { _, pan, zoom, _ ->
                                val newScale = (scale * zoom).coerceIn(1f, 3.2f)
                                scale = newScale
                                offset = if (newScale > 1f) {
                                    Offset(
                                        x = (offset.x + pan.x).coerceIn(-400f, 400f),
                                        y = (offset.y + pan.y).coerceIn(-400f, 400f),
                                    )
                                } else {
                                    Offset.Zero
                                }
                            }
                        },
                    contentAlignment = Alignment.Center,
                ) {
                    Image(
                        painter = painterResource(id = item.imageRes),
                        contentDescription = item.caption,
                        contentScale = ContentScale.Fit,
                        modifier = Modifier
                            .fillMaxWidth()
                            .graphicsLayer(
                                scaleX = scale,
                                scaleY = scale,
                                translationX = offset.x,
                                translationY = offset.y,
                            ),
                    )
                }
            }

            // Top Overlay
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .statusBarsPadding()
                    .padding(horizontal = 12.dp, vertical = 10.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text(
                    text = "$templeName • ${pagerState.currentPage + 1}/${photos.size}",
                    style = MaterialTheme.typography.titleSmall,
                    color = Color.White,
                )
                Surface(shape = CircleShape, color = Color(0x66FFFFFF)) {
                    IconButton(
                        onClick = onDismiss,
                        modifier = Modifier.testTag("lightbox_close_btn"),
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.Close,
                            contentDescription = "Close photo viewer",
                            tint = Color.White,
                        )
                    }
                }
            }

            // Caption Bar
            val current = photos[pagerState.currentPage]
            Surface(
                modifier = Modifier
                    .align(Alignment.BottomCenter)
                    .fillMaxWidth()
                    .navigationBarsPadding()
                    .padding(16.dp),
                shape = RoundedCornerShape(18.dp),
                color = Color(0xCC1E140F),
                border = BorderStroke(1.dp, Color(0x33FFDDB8)),
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text(
                        text = current.tag.uppercase(),
                        style = MaterialTheme.typography.labelSmall,
                        color = Color(0xFFF4A843),
                    )
                    Text(
                        text = current.title,
                        style = MaterialTheme.typography.headlineSmall,
                        color = Color.White,
                    )
                    Spacer(modifier = Modifier.height(3.dp))
                    Text(
                        text = current.caption,
                        style = MaterialTheme.typography.bodySmall,
                        color = Color(0xE0F5EADF),
                    )
                }
            }
        }
    }
}

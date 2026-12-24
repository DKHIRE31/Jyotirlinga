package com.example

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Explore
import androidx.compose.material.icons.outlined.LiveTv
import androidx.compose.material.icons.outlined.Map
import androidx.compose.material.icons.outlined.Route
import androidx.compose.material.icons.rounded.Explore
import androidx.compose.material.icons.rounded.LiveTv
import androidx.compose.material.icons.rounded.Map
import androidx.compose.material.icons.rounded.Route
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationRail
import androidx.compose.material3.NavigationRailItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.NavDestination.Companion.hierarchy
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.NavHostController
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.example.data.JyotirlingaCatalog
import com.example.ui.components.MiniAudioPlayerBar
import com.example.ui.screens.ExploreScreen
import com.example.ui.screens.LiveAudioScreen
import com.example.ui.screens.MapScreen
import com.example.ui.screens.TempleDetailScreen
import com.example.ui.screens.YatraPlannerScreen
import com.example.ui.theme.JyotirlingaTheme
import com.example.viewmodel.JyotirlingaViewModel

private const val ROUTE_EXPLORE = "explore"
private const val ROUTE_MAP = "map"
private const val ROUTE_LIVE_AUDIO = "live_audio"
private const val ROUTE_YATRA = "yatra"
private const val ROUTE_DETAIL = "detail/{templeId}"

private data class NavItem(
    val route: String,
    val label: String,
    val selectedIcon: ImageVector,
    val unselectedIcon: ImageVector,
)

private val bottomNavItems = listOf(
    NavItem(ROUTE_EXPLORE, "Explore", Icons.Rounded.Explore, Icons.Outlined.Explore),
    NavItem(ROUTE_MAP, "Map", Icons.Rounded.Map, Icons.Outlined.Map),
    NavItem(ROUTE_LIVE_AUDIO, "Live & Audio", Icons.Rounded.LiveTv, Icons.Outlined.LiveTv),
    NavItem(ROUTE_YATRA, "Yatra", Icons.Rounded.Route, Icons.Outlined.Route),
)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            JyotirlingaTheme {
                JyotirlingaApp()
            }
        }
    }
}

@Composable
fun JyotirlingaApp(
    viewModel: JyotirlingaViewModel = viewModel(),
) {
    val navController = rememberNavController()
    val state by viewModel.uiState.collectAsStateWithLifecycle()
    val snackbarHostState = remember { SnackbarHostState() }

    LaunchedEffect(state.statusBanner) {
        val message = state.statusBanner ?: return@LaunchedEffect
        snackbarHostState.showSnackbar(message)
        viewModel.clearStatusBanner()
    }

    val navBackStackEntry by navController.currentBackStackEntryAsState()
    val currentDestination = navBackStackEntry?.destination
    val isDetailScreen = currentDestination?.route == ROUTE_DETAIL

    fun navigateTopTab(route: String) {
        navController.navigate(route) {
            popUpTo(navController.graph.findStartDestination().id) {
                saveState = true
            }
            launchSingleTop = true
            restoreState = true
        }
    }

    fun openDetail(templeId: String) {
        navController.navigate("detail/$templeId") {
            launchSingleTop = true
        }
    }

    BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
        val useRail = maxWidth >= 600.dp

        Row(modifier = Modifier.fillMaxSize()) {
            if (useRail && !isDetailScreen) {
                NavigationRail(
                    containerColor = MaterialTheme.colorScheme.surfaceContainerLow,
                    modifier = Modifier.windowInsetsPadding(WindowInsets.safeDrawing),
                ) {
                    bottomNavItems.forEach { item ->
                        val selected = currentDestination?.hierarchy?.any { it.route == item.route } == true
                        NavigationRailItem(
                            selected = selected,
                            onClick = { navigateTopTab(item.route) },
                            icon = {
                                Icon(
                                    imageVector = if (selected) item.selectedIcon else item.unselectedIcon,
                                    contentDescription = item.label,
                                )
                            },
                            label = { Text(item.label) },
                        )
                    }
                }
            }

            Scaffold(
                modifier = Modifier.weight(1f),
                containerColor = MaterialTheme.colorScheme.background,
                contentWindowInsets = WindowInsets(0, 0, 0, 0),
                snackbarHost = { SnackbarHost(hostState = snackbarHostState) },
                bottomBar = {
                    Column {
                        MiniAudioPlayerBar(
                            audioState = state.audioState,
                            onTogglePlayPause = viewModel::toggleAudioPlayPause,
                            onNextChapter = viewModel::nextAudioChapter,
                            onStop = viewModel::stopAudio,
                            onOpenTemple = { templeId -> openDetail(templeId) },
                            modifier = if (isDetailScreen || useRail) {
                                Modifier.windowInsetsPadding(WindowInsets.navigationBars)
                            } else {
                                Modifier
                            },
                        )
                        if (!useRail && !isDetailScreen) {
                            NavigationBar(
                                containerColor = MaterialTheme.colorScheme.surfaceContainerLow,
                                tonalElevation = 4.dp,
                            ) {
                                bottomNavItems.forEach { item ->
                                    val selected = currentDestination?.hierarchy?.any { it.route == item.route } == true
                                    NavigationBarItem(
                                        selected = selected,
                                        onClick = { navigateTopTab(item.route) },
                                        icon = {
                                            Icon(
                                                imageVector = if (selected) item.selectedIcon else item.unselectedIcon,
                                                contentDescription = item.label,
                                            )
                                        },
                                        label = {
                                            Text(
                                                text = item.label,
                                                style = MaterialTheme.typography.labelSmall,
                                                maxLines = 1,
                                            )
                                        },
                                        modifier = Modifier.testTag("nav_${item.route}"),
                                    )
                                }
                            }
                        }
                    }
                },
            ) { innerPadding ->
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(bottom = innerPadding.calculateBottomPadding()),
                ) {
                    JyotirlingaNavHost(
                        navController = navController,
                        state = state,
                        viewModel = viewModel,
                        onOpenDetail = ::openDetail,
                        onNavigateTab = ::navigateTopTab,
                    )
                }
            }
        }
    }
}

@Composable
private fun JyotirlingaNavHost(
    navController: NavHostController,
    state: com.example.viewmodel.MainUiState,
    viewModel: JyotirlingaViewModel,
    onOpenDetail: (String) -> Unit,
    onNavigateTab: (String) -> Unit,
) {
    NavHost(
        navController = navController,
        startDestination = ROUTE_EXPLORE,
    ) {
        composable(ROUTE_EXPLORE) {
            ExploreScreen(
                state = state,
                onSearchChange = viewModel::onSearchQueryChange,
                onRegionChange = viewModel::onRegionFilterChange,
                onTempleClick = onOpenDetail,
                onToggleBookmark = viewModel::toggleBookmark,
                onQuickAudioPlay = { temple -> viewModel.playAudioChapter(temple, 0) },
                onOpenMapTab = { onNavigateTab(ROUTE_MAP) },
                onOpenLiveTab = { onNavigateTab(ROUTE_LIVE_AUDIO) },
            )
        }
        composable(ROUTE_MAP) {
            MapScreen(
                state = state,
                onSelectTemple = viewModel::onSelectMapTemple,
                onRegionChange = viewModel::onMapRegionFilterChange,
                onToggleRouteVisibility = viewModel::onToggleShowRouteOnMap,
                onToggleTempleInTrip = viewModel::toggleTempleInDraftTrip,
                onLoadPreset = viewModel::loadPreset,
                onOpenTempleDetail = onOpenDetail,
                onOpenPlannerTab = { onNavigateTab(ROUTE_YATRA) },
            )
        }
        composable(ROUTE_LIVE_AUDIO) {
            LiveAudioScreen(
                state = state,
                onPlayTempleAudio = viewModel::playAudioChapter,
                onTogglePlayPause = viewModel::toggleAudioPlayPause,
                onCycleSpeed = viewModel::cycleAudioSpeed,
                onOpenTempleDetail = onOpenDetail,
            )
        }
        composable(ROUTE_YATRA) {
            YatraPlannerScreen(
                state = state,
                onTitleChange = viewModel::updateDraftTripTitle,
                onMoveStop = viewModel::moveDraftStop,
                onRemoveStop = viewModel::toggleTempleInDraftTrip,
                onOptimizeRoute = viewModel::optimizeDraftRoute,
                onSaveTrip = { viewModel.saveCurrentDraftTrip() },
                onClearTrip = viewModel::clearDraftTrip,
                onLoadPreset = viewModel::loadPreset,
                onLoadSavedTrip = viewModel::loadSavedTrip,
                onDeleteSavedTrip = viewModel::deleteSavedTrip,
                onToggleVisited = viewModel::toggleVisited,
                onOpenTempleDetail = onOpenDetail,
            )
        }
        composable(
            route = ROUTE_DETAIL,
            arguments = listOf(navArgument("templeId") { type = NavType.StringType }),
        ) { backStackEntry ->
            val templeId = backStackEntry.arguments?.getString("templeId").orEmpty()
            val temple = JyotirlingaCatalog.getById(templeId)
            if (temple != null) {
                TempleDetailScreen(
                    temple = temple,
                    progress = state.progressMap[temple.id],
                    isInDraftTrip = temple.id in state.draftTripStopIds,
                    audioState = state.audioState,
                    onBack = { navController.popBackStack() },
                    onToggleVisited = { viewModel.toggleVisited(temple.id) },
                    onToggleBookmark = { viewModel.toggleBookmark(temple.id) },
                    onToggleTripStop = { viewModel.toggleTempleInDraftTrip(temple.id) },
                    onSaveNote = { note -> viewModel.savePersonalNote(temple.id, note) },
                    onPlayChapter = { chapterIdx -> viewModel.playAudioChapter(temple, chapterIdx) },
                    onTogglePlayPause = viewModel::toggleAudioPlayPause,
                    onCycleSpeed = viewModel::cycleAudioSpeed,
                )
            } else {
                Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                    Text("Temple not found")
                }
            }
        }
    }
}

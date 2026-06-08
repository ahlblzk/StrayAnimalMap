package com.strayanimalmap.ui.navigation

import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.navigation.NavDestination.Companion.hierarchy
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.strayanimalmap.ui.screens.AnimalsScreen
import com.strayanimalmap.ui.screens.DashboardScreen
import com.strayanimalmap.ui.screens.FeedScreen
import com.strayanimalmap.ui.screens.MapScreen
import com.strayanimalmap.ui.screens.ProfileScreen
import com.strayanimalmap.ui.screens.ReportsScreen
import com.strayanimalmap.ui.screens.SettingsScreen
import com.strayanimalmap.ui.screens.TasksScreen
import com.strayanimalmap.ui.state.RescueViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle

private data class BottomDestination(val route: String, val label: String)

private val bottomDestinations = listOf(
    BottomDestination("dashboard", "总览"),
    BottomDestination("map", "地图"),
    BottomDestination("animals", "动物"),
    BottomDestination("reports", "线索"),
    BottomDestination("tasks", "任务"),
    BottomDestination("feed", "动态"),
)

@Composable
fun AppNavGraph(viewModel: RescueViewModel) {
    val navController = rememberNavController()
    val backStackEntry by navController.currentBackStackEntryAsState()
    val route = backStackEntry?.destination?.route ?: "dashboard"
    val state by viewModel.uiState.collectAsStateWithLifecycle()

    Scaffold(
        topBar = {
            TopAppBar(title = { Text(titleFor(route)) })
        },
        bottomBar = {
            if (route in bottomDestinations.map { it.route }) {
                NavigationBar {
                    bottomDestinations.forEach { destination ->
                        NavigationBarItem(
                            selected = backStackEntry?.destination?.hierarchy?.any { it.route == destination.route } == true || route == destination.route,
                            onClick = {
                                navController.navigate(destination.route) {
                                    popUpTo(navController.graph.findStartDestination().id) {
                                        saveState = true
                                    }
                                    launchSingleTop = true
                                    restoreState = true
                                }
                            },
                            icon = { Text("•") },
                            label = { Text(destination.label) },
                        )
                    }
                }
            }
        },
    ) { padding ->
        NavHost(
            navController = navController,
            startDestination = "dashboard",
            modifier = Modifier.padding(padding),
        ) {
            composable("dashboard") { DashboardScreen(state = state, onProfile = { navController.navigate("profile") }, onSettings = { navController.navigate("settings") }) }
            composable("map") { MapScreen(state = state) }
            composable("animals") { AnimalsScreen(state = state, onFollow = viewModel::toggleFollow) }
            composable("reports") { ReportsScreen(state = state, onSubmit = viewModel::submitReport) }
            composable("tasks") { TasksScreen(state = state, onComplete = viewModel::completeTask) }
            composable("feed") { FeedScreen(state = state) }
            composable("profile") { ProfileScreen(state = state, onSettings = { navController.navigate("settings") }, onBack = { navController.popBackStack() }) }
            composable("settings") { SettingsScreen(onBack = { navController.popBackStack() }) }
        }
    }
}

private fun titleFor(route: String): String = when (route) {
    "dashboard" -> "流浪动物地图"
    "map" -> "地图巡护"
    "animals" -> "动物档案"
    "reports" -> "线索审核"
    "tasks" -> "任务调度"
    "feed" -> "社区动态"
    "profile" -> "个人中心"
    "settings" -> "系统设置"
    else -> "流浪动物地图"
}

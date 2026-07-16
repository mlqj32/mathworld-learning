package com.mathworld.nativeapp.ui

import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Bookmark
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.MenuBook
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.unit.dp
import androidx.navigation.NavHostController
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.mathworld.nativeapp.ui.navigation.Routes
import com.mathworld.nativeapp.ui.navigation.isTopLevelRoute
import com.mathworld.nativeapp.ui.navigation.navigateToSegmentGradeList
import com.mathworld.nativeapp.ui.navigation.navigateTopLevelTab
import com.mathworld.nativeapp.ui.screens.BookmarksScreen
import com.mathworld.nativeapp.ui.screens.CatalogRootScreen
import com.mathworld.nativeapp.ui.screens.ChapterScreen
import com.mathworld.nativeapp.ui.screens.GradeScreen
import com.mathworld.nativeapp.ui.screens.HomeScreen
import com.mathworld.nativeapp.ui.screens.ReaderScreen
import com.mathworld.nativeapp.ui.screens.SearchScreen
import com.mathworld.nativeapp.ui.screens.SegmentListScreen
import com.mathworld.nativeapp.ui.theme.MathWorldTheme

private data class BottomTab(val route: String, val label: String, val icon: ImageVector)

private val TABS = listOf(
    BottomTab(Routes.HOME, "首页", Icons.Default.Home),
    BottomTab(Routes.CATALOG, "目录", Icons.Default.MenuBook),
    BottomTab(Routes.SEARCH, "搜索", Icons.Default.Search),
    BottomTab(Routes.BOOKMARKS, "书签", Icons.Default.Bookmark),
)

@Composable
fun MathWorldApp(vm: MathWorldViewModel) {
    val dark by vm.darkMode.collectAsState()
    MathWorldTheme(darkTheme = dark) {
        val nav = rememberNavController()
        val backStack by nav.currentBackStackEntryAsState()
        val route = backStack?.destination?.route
        val showBottomBar = isTopLevelRoute(route)
        val focusManager = LocalFocusManager.current
        val keyboard = LocalSoftwareKeyboardController.current

        fun switchTab(target: String) {
            focusManager.clearFocus()
            keyboard?.hide()
            nav.navigateTopLevelTab(target, route)
        }

        Scaffold(
            bottomBar = {
                if (showBottomBar) {
                    NavigationBar(
                        containerColor = MaterialTheme.colorScheme.surface,
                        tonalElevation = 3.dp,
                    ) {
                        TABS.forEach { tab ->
                            NavigationBarItem(
                                selected = route == tab.route,
                                onClick = { switchTab(tab.route) },
                                icon = { Icon(tab.icon, tab.label) },
                                label = { Text(tab.label) },
                                colors = NavigationBarItemDefaults.colors(
                                    selectedIconColor = MaterialTheme.colorScheme.primary,
                                    selectedTextColor = MaterialTheme.colorScheme.primary,
                                    indicatorColor = MaterialTheme.colorScheme.primaryContainer,
                                ),
                            )
                        }
                    }
                }
            },
        ) { padding ->
            val openSegment: (String, String) -> Unit = { segmentId, anchor ->
                focusManager.clearFocus()
                keyboard?.hide()
                nav.navigateToSegmentGradeList(segmentId, anchor)
            }
            MathWorldNavHost(nav, vm, Modifier.padding(padding), ::switchTab, openSegment)
        }
    }
}

@Composable
private fun MathWorldNavHost(
    nav: NavHostController,
    vm: MathWorldViewModel,
    modifier: Modifier = Modifier,
    switchTab: (String) -> Unit,
    openSegment: (String, String) -> Unit,
) {
    NavHost(nav, startDestination = Routes.HOME, modifier = modifier) {
        composable(Routes.HOME) {
            HomeScreen(
                vm = vm,
                onContinue = { nav.navigate(Routes.reader(it)) },
                onSegment = { openSegment(it, Routes.HOME) },
                onSearch = { switchTab(Routes.SEARCH) },
            )
        }
        composable(Routes.CATALOG) {
            CatalogRootScreen(vm) { openSegment(it, Routes.CATALOG) }
        }
        composable(Routes.SEARCH) {
            SearchScreen(vm) { nav.navigate(Routes.reader(it)) }
        }
        composable(Routes.BOOKMARKS) {
            BookmarksScreen(vm) { nav.navigate(Routes.reader(it)) }
        }
        composable(
            Routes.SEGMENT,
            arguments = listOf(navArgument("segmentId") { type = NavType.StringType }),
        ) { entry ->
            SegmentListScreen(
                vm,
                entry.arguments?.getString("segmentId")!!,
                onGrade = { nav.navigate(Routes.grade(it)) },
                onBack = { nav.popBackStack() },
            )
        }
        composable(
            Routes.CATALOG_GRADE,
            arguments = listOf(navArgument("gradeId") { type = NavType.StringType }),
        ) { entry ->
            GradeScreen(
                vm,
                entry.arguments?.getString("gradeId")!!,
                onChapter = { g, c -> nav.navigate(Routes.chapter(g, c)) },
                onBack = { nav.popBackStack() },
            )
        }
        composable(
            Routes.CATALOG_CHAPTER,
            arguments = listOf(
                navArgument("gradeId") { type = NavType.StringType },
                navArgument("chapterId") { type = NavType.StringType },
            ),
        ) { entry ->
            ChapterScreen(
                vm,
                entry.arguments?.getString("gradeId")!!,
                entry.arguments?.getString("chapterId")!!,
                onSection = { nav.navigate(Routes.reader(it)) },
                onBack = { nav.popBackStack() },
            )
        }
        composable(
            Routes.READER,
            arguments = listOf(navArgument("sectionId") { type = NavType.StringType }),
        ) { entry ->
            ReaderScreen(
                vm,
                entry.arguments?.getString("sectionId")!!,
                onBack = { nav.popBackStack() },
                onNavigate = { nav.navigate(Routes.reader(it)) { popUpTo(Routes.HOME) } },
            )
        }
    }
}

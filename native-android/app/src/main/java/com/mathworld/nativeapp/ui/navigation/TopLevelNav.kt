package com.mathworld.nativeapp.ui.navigation

import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.NavHostController

private val TOP_LEVEL = setOf(
    Routes.HOME,
    Routes.CATALOG,
    Routes.SEARCH,
    Routes.BOOKMARKS,
)

fun isTopLevelRoute(route: String?): Boolean = route in TOP_LEVEL

/**
 * 进入学段教材表（册次列表）。从首页进入时清理中间栈，确保返回首页而非目录 Tab。
 */
fun NavHostController.navigateToSegmentGradeList(segmentId: String, anchorRoute: String) {
    val dest = Routes.segment(segmentId)
    if (currentDestination?.route == dest) return

    navigate(dest) {
        popUpTo(anchorRoute) { inclusive = false }
        launchSingleTop = true
    }
}

/**
 * 底部 Tab 切换：优先 popBackStack 回到已有条目，避免 Search → Home 卡在搜索页。
 */
fun NavHostController.navigateTopLevelTab(targetRoute: String, currentRoute: String?) {
    if (currentRoute == targetRoute) return

    if (popBackStack(targetRoute, inclusive = false)) {
        return
    }

    navigate(targetRoute) {
        popUpTo(graph.findStartDestination().id) {
            saveState = true
        }
        launchSingleTop = true
        restoreState = true
    }
}

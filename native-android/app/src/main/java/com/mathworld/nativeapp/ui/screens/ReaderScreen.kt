package com.mathworld.nativeapp.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.filled.Bookmark
import androidx.compose.material.icons.filled.BookmarkBorder
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.ScrollableTabRow
import androidx.compose.material3.Tab
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.mathworld.nativeapp.data.TocUtils
import com.mathworld.nativeapp.data.model.TopicContent
import com.mathworld.nativeapp.ui.MathWorldViewModel
import com.mathworld.nativeapp.ui.components.KatexReaderWebView
import com.mathworld.nativeapp.ui.components.ReaderThemeStyle
import com.mathworld.nativeapp.ui.theme.Gold
import com.mathworld.nativeapp.ui.theme.Navy
import com.mathworld.nativeapp.ui.theme.WarningBg
import com.mathworld.nativeapp.ui.theme.WarningBorder
import kotlinx.coroutines.launch

private val TABS = listOf("概览", "概念", "要点", "练习", "易错")

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ReaderScreen(
    vm: MathWorldViewModel,
    sectionId: String,
    onBack: () -> Unit,
    onNavigate: (String) -> Unit,
) {
    var content by remember { mutableStateOf<TopicContent?>(null) }
    var bodyHtml by remember { mutableStateOf("") }
    var loading by remember { mutableStateOf(true) }
    var loadError by remember { mutableStateOf<String?>(null) }
    var tab by remember { mutableIntStateOf(0) }
    var webViewFailed by remember(sectionId) { mutableStateOf(false) }
    val bookmarks by vm.bookmarks.collectAsState()
    val sections by vm.sections.collectAsState()
    val scope = rememberCoroutineScope()
    val isBookmarked = sectionId in bookmarks
    val (prev, next) = remember(sections, sectionId) {
        TocUtils.getAdjacentSections(sections, sectionId)
    }
    val flat = remember(sections, sectionId) { vm.sectionById(sectionId) }

    LaunchedEffect(sectionId) {
        loading = true
        loadError = null
        tab = 0
        webViewFailed = false
        try {
            content = vm.loadTopic(sectionId)
            bodyHtml = vm.loadTopicHtml(sectionId, 0)
            vm.markRead(sectionId)
        } catch (e: Exception) {
            loadError = e.message ?: "内容加载失败"
            content = null
            bodyHtml = ""
        }
        loading = false
    }

    LaunchedEffect(sectionId, tab) {
        if (content == null) return@LaunchedEffect
        try {
            bodyHtml = vm.loadTopicHtml(sectionId, tab)
        } catch (_: Exception) {
            webViewFailed = true
        }
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Column {
                        Text(flat?.gradeTitle ?: "阅读", fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        Text(content?.title ?: "加载中…", fontSize = 16.sp, maxLines = 1)
                    }
                },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.AutoMirrored.Filled.ArrowBack, "返回")
                    }
                },
                actions = {
                    IconButton(onClick = { scope.launch { vm.toggleBookmark(sectionId) } }) {
                        Icon(
                            if (isBookmarked) Icons.Default.Bookmark else Icons.Default.BookmarkBorder,
                            "书签",
                            tint = if (isBookmarked) Gold else MaterialTheme.colorScheme.onSurface,
                        )
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = MaterialTheme.colorScheme.surface),
            )
        },
        bottomBar = {
            Row(
                Modifier
                    .fillMaxWidth()
                    .background(MaterialTheme.colorScheme.surface)
                    .padding(horizontal = 8.dp, vertical = 8.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
            ) {
                NavChip(
                    label = "上一节",
                    enabled = prev != null,
                    onClick = { prev?.let { onNavigate(it.id) } },
                )
                NavChip(
                    label = "下一节",
                    enabled = next != null,
                    forward = true,
                    onClick = { next?.let { onNavigate(it.id) } },
                )
            }
        },
    ) { padding ->
        if (loading) {
            Box(Modifier.fillMaxSize().padding(padding), contentAlignment = Alignment.Center) {
                CircularProgressIndicator(color = Navy)
            }
            return@Scaffold
        }
        if (loadError != null || content == null) {
            Box(Modifier.fillMaxSize().padding(padding), contentAlignment = Alignment.Center) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Text("内容加载失败", fontWeight = FontWeight.Bold, color = Navy)
                    Text(loadError ?: "未知错误", color = MaterialTheme.colorScheme.onSurfaceVariant, modifier = Modifier.padding(top = 8.dp))
                }
            }
            return@Scaffold
        }

        val c = content!!
        val cs = MaterialTheme.colorScheme
        val pageStyle = remember(cs) {
            ReaderThemeStyle.build(
                textColor = cs.onSurface.toHex(),
                mutedColor = cs.onSurfaceVariant.toHex(),
                primaryColor = Navy.toHex(),
                cardBg = cs.surface.toHex(),
                formulaBg = cs.primaryContainer.copy(alpha = 0.3f).toHex(),
                warningBg = WarningBg.toHex(),
                warningBorder = WarningBorder.toHex(),
            )
        }

        Column(Modifier.fillMaxSize().padding(padding)) {
            ScrollableTabRow(
                selectedTabIndex = tab,
                edgePadding = 12.dp,
                containerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f),
            ) {
                TABS.forEachIndexed { i, title ->
                    Tab(
                        selected = tab == i,
                        onClick = { tab = i },
                        text = { Text(title, fontSize = 13.sp) },
                    )
                }
            }

            if (webViewFailed) {
                ReaderComposeFallback(
                    content = c,
                    tab = tab,
                    modifier = Modifier.fillMaxSize(),
                    onNavigate = onNavigate,
                    sectionTitleResolver = { rid -> vm.sectionById(rid)?.title },
                )
            } else {
                KatexReaderWebView(
                    bodyHtml = bodyHtml,
                    pageStyle = pageStyle,
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(horizontal = 16.dp, vertical = 12.dp),
                    onSectionLink = onNavigate,
                    onRenderFailed = { webViewFailed = true },
                )
            }
        }
    }
}

private fun Color.toHex(): String {
    val argb = toArgb()
    return String.format("#%06X", 0xFFFFFF and argb)
}

@Composable
private fun NavChip(label: String, enabled: Boolean, forward: Boolean = false, onClick: () -> Unit) {
    Card(
        onClick = onClick,
        enabled = enabled,
        shape = RoundedCornerShape(12.dp),
        colors = CardDefaults.cardColors(
            containerColor = if (enabled) Navy else MaterialTheme.colorScheme.surfaceVariant,
        ),
    ) {
        Row(Modifier.padding(horizontal = 16.dp, vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) {
            if (!forward) Icon(Icons.AutoMirrored.Filled.ArrowBack, null, tint = Color.White, modifier = Modifier.padding(end = 4.dp))
            Text(label, color = if (enabled) Color.White else MaterialTheme.colorScheme.onSurfaceVariant, fontSize = 14.sp)
            if (forward) Icon(Icons.AutoMirrored.Filled.ArrowForward, null, tint = Color.White, modifier = Modifier.padding(start = 4.dp))
        }
    }
}

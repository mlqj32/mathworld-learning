package com.mathworld.nativeapp.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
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
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.School
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.mathworld.nativeapp.data.TocUtils
import com.mathworld.nativeapp.data.model.TocNode
import com.mathworld.nativeapp.ui.AppInfo
import com.mathworld.nativeapp.ui.MathWorldViewModel
import com.mathworld.nativeapp.ui.components.SEGMENT_CATALOG
import com.mathworld.nativeapp.ui.theme.Gold
import com.mathworld.nativeapp.ui.theme.Navy

private val SEGMENTS = SEGMENT_CATALOG.map { seg ->
    seg.copy(desc = seg.desc.replace("\n", " · "))
}

@Composable
fun HomeScreen(
    vm: MathWorldViewModel,
    onContinue: (String) -> Unit,
    onSegment: (String) -> Unit,
    onSearch: () -> Unit,
) {
    val ready by vm.ready.collectAsState()
    val lastRead by vm.lastReadId.collectAsState()
    val progressMap by vm.allProgress.collectAsState()
    val sections by vm.sections.collectAsState()

    if (!ready) {
        Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
            CircularProgressIndicator(color = Navy)
        }
        return
    }

    val total = sections.size
    val completed = progressMap.count { it.value >= 100f }
    val pct = if (total > 0) completed.toFloat() / total else 0f
    val lastSection = lastRead?.let { vm.sectionById(it) }
    val segmentStats = remember(sections, progressMap) {
        SEGMENTS.associate { seg ->
            val segSections = sections.filter { it.segmentId == seg.id }
            val done = segSections.count { (progressMap[it.id] ?: 0f) >= 100f }
            val segPct = if (segSections.isNotEmpty()) done.toFloat() / segSections.size else 0f
            seg.id to Triple(segSections.size, done, segPct)
        }
    }
    val availableSegmentIds = remember(sections) {
        sections.map { it.segmentId }.toSet()
    }

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(24.dp))
                    .background(Brush.linearGradient(listOf(Navy, Color(0xFF2A5082))))
                    .padding(24.dp),
            ) {
                Text("数学世界", color = Color.White, fontSize = 28.sp, fontWeight = FontWeight.Bold)
                Text(
                    AppInfo.VERSION_LABEL + " · 全库 ${vm.sectionCount()} 节",
                    color = Color.White.copy(alpha = 0.85f),
                    fontSize = 14.sp,
                    modifier = Modifier.padding(top = 4.dp),
                )
                Spacer(Modifier.height(16.dp))
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(contentAlignment = Alignment.Center) {
                        CircularProgressIndicator(
                            progress = { pct },
                            modifier = Modifier.size(56.dp),
                            color = Gold,
                            trackColor = Color.White.copy(0.2f),
                            strokeWidth = 5.dp,
                        )
                        Text("${(pct * 100).toInt()}%", color = Color.White, fontSize = 12.sp, fontWeight = FontWeight.Bold)
                    }
                    Spacer(Modifier.width(16.dp))
                    Column {
                        Text("学习进度", color = Color.White, fontWeight = FontWeight.SemiBold)
                        Text("已读 $completed / $total 节", color = Color.White.copy(0.8f), fontSize = 13.sp)
                    }
                }
            }
        }

        if (lastSection != null) {
            item {
                Card(
                    onClick = { onContinue(lastSection.id) },
                    shape = RoundedCornerShape(20.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                    elevation = CardDefaults.cardElevation(2.dp),
                ) {
                    Row(
                        Modifier.padding(20.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Box(
                            Modifier
                                .size(48.dp)
                                .clip(CircleShape)
                                .background(Navy),
                            contentAlignment = Alignment.Center,
                        ) {
                            Icon(Icons.Default.PlayArrow, null, tint = Color.White)
                        }
                        Spacer(Modifier.width(16.dp))
                        Column(Modifier.weight(1f)) {
                            Text("继续学习", fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                            Text(lastSection.title, fontWeight = FontWeight.SemiBold, fontSize = 16.sp)
                            Text(lastSection.gradeTitle, fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                        Icon(Icons.AutoMirrored.Filled.ArrowForward, null, tint = Navy)
                    }
                }
            }
        }

        item {
            Card(
                onClick = onSearch,
                shape = RoundedCornerShape(16.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
            ) {
                Row(Modifier.padding(16.dp), verticalAlignment = Alignment.CenterVertically) {
                    Text("🔍", fontSize = 20.sp)
                    Spacer(Modifier.width(12.dp))
                    Text("搜索知识点、公式…", color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
            }
        }

        item {
            Text("选择学段", fontWeight = FontWeight.Bold, fontSize = 18.sp, modifier = Modifier.padding(top = 8.dp))
        }

        items(SEGMENTS.filter { it.id in availableSegmentIds }, key = { it.id }) { seg ->
            val (segTotal, segDone, segPct) = segmentStats[seg.id] ?: Triple(0, 0, 0f)

            Card(
                onClick = { onSegment(seg.id) },
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                elevation = CardDefaults.cardElevation(1.dp),
            ) {
                Column(Modifier.padding(20.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(seg.emoji, fontSize = 28.sp)
                        Spacer(Modifier.width(12.dp))
                        Column(Modifier.weight(1f)) {
                            Text(seg.title, fontWeight = FontWeight.Bold, fontSize = 18.sp, color = seg.color)
                            Text(seg.desc, fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                        Icon(Icons.Default.School, null, tint = seg.color.copy(alpha = 0.6f))
                    }
                    Spacer(Modifier.height(12.dp))
                    LinearProgressIndicator(
                        progress = { segPct },
                        modifier = Modifier.fillMaxWidth().height(6.dp).clip(RoundedCornerShape(3.dp)),
                        color = seg.color,
                        trackColor = seg.color.copy(alpha = 0.15f),
                    )
                    Text(
                        "$segDone / $segTotal 节",
                        fontSize = 12.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.padding(top = 6.dp),
                    )
                }
            }
        }
    }
}

@Composable
fun SegmentListScreen(
    vm: MathWorldViewModel,
    segmentId: String,
    onGrade: (String) -> Unit,
    onBack: () -> Unit,
) {
    val segments by vm.segments.collectAsState()
    val segment = remember(segmentId, segments) {
        segments.firstOrNull { it.id == segmentId } ?: vm.segmentNode(segmentId)
    }
    val grades = remember(segmentId, segments) {
        TocUtils.getGradesBySegment(segments, segmentId)
    }
    val sectionCount = remember(segmentId) { vm.segmentSectionCount(segmentId) }

    Column(Modifier.fillMaxSize()) {
        Row(
            Modifier
                .fillMaxWidth()
                .padding(horizontal = 8.dp, vertical = 12.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text("←", Modifier.clickable(onClick = onBack).padding(12.dp), fontSize = 20.sp, color = Navy)
            Text(
                segment?.title ?: "教材目录",
                fontWeight = FontWeight.Bold,
                fontSize = 20.sp,
                modifier = Modifier.padding(start = 4.dp),
            )
        }

        Column(Modifier.padding(horizontal = 16.dp, vertical = 4.dp)) {
            Text("教材表", fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
            if (!segment?.textbookSeries.isNullOrBlank()) {
                Text(
                    segment!!.textbookSeries!!,
                    fontSize = 14.sp,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.padding(top = 4.dp),
                )
            }
            if (sectionCount > 0) {
                Text(
                    "共 $sectionCount 节 · ${grades.size} 册",
                    fontSize = 13.sp,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.padding(top = 4.dp, bottom = 12.dp),
                )
            }
        }

        if (segment == null || grades.isEmpty()) {
            Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                Text("未找到该学段教材", color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        } else {
            LazyColumn(
                contentPadding = PaddingValues(horizontal = 16.dp, vertical = 8.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                items(grades, key = { it.id }) { grade ->
                    val chapterCount = grade.children?.size ?: 0
                    Card(
                        onClick = { onGrade(grade.id) },
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                        elevation = CardDefaults.cardElevation(defaultElevation = 1.dp),
                    ) {
                        Row(
                            Modifier.padding(16.dp),
                            verticalAlignment = Alignment.CenterVertically,
                        ) {
                            Column(Modifier.weight(1f)) {
                                Text(grade.title, fontWeight = FontWeight.SemiBold, fontSize = 16.sp)
                                Text(
                                    grade.edition ?: "人教版",
                                    fontSize = 12.sp,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                                )
                                Text(
                                    "$chapterCount 章",
                                    fontSize = 13.sp,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                                    modifier = Modifier.padding(top = 4.dp),
                                )
                            }
                            Icon(
                                Icons.AutoMirrored.Filled.ArrowForward,
                                contentDescription = null,
                                tint = MaterialTheme.colorScheme.onSurfaceVariant,
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun GradeScreen(
    vm: MathWorldViewModel,
    gradeId: String,
    onChapter: (String, String) -> Unit,
    onBack: () -> Unit,
) {
    val segments by vm.segments.collectAsState()
    val grade = segments.flatMap { it.children.orEmpty() }.firstOrNull { it.id == gradeId }
    val chapters = grade?.children.orEmpty()

    CatalogScaffold(title = grade?.title ?: "册", onBack = onBack) {
        items(chapters) { chapter ->
            val sectionCount = chapter.children?.size ?: 0
            CatalogRow(
                title = chapter.title,
                subtitle = "$sectionCount 节",
                onClick = { onChapter(gradeId, chapter.id) },
            )
        }
    }
}

@Composable
fun ChapterScreen(
    vm: MathWorldViewModel,
    gradeId: String,
    chapterId: String,
    onSection: (String) -> Unit,
    onBack: () -> Unit,
) {
    val segments by vm.segments.collectAsState()
    val progressMap by vm.allProgress.collectAsState()
    val grade = segments.flatMap { it.children.orEmpty() }.firstOrNull { it.id == gradeId }
    val chapter = grade?.children?.firstOrNull { it.id == chapterId }
    val sections = chapter?.children.orEmpty()

    CatalogScaffold(title = chapter?.title ?: "章", onBack = onBack) {
        items(sections) { section ->
            val done = (progressMap[section.id] ?: 0f) >= 100f
            CatalogRow(
                title = section.title,
                subtitle = if (done) "已读 ✓" else "未读",
                onClick = { onSection(section.id) },
                trailing = if (done) "✓" else null,
            )
        }
    }
}

@Composable
private fun CatalogScaffold(
    title: String,
    onBack: () -> Unit,
    content: androidx.compose.foundation.lazy.LazyListScope.() -> Unit,
) {
    Column(Modifier.fillMaxSize()) {
        Row(
            Modifier
                .fillMaxWidth()
                .padding(horizontal = 8.dp, vertical = 12.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text("←", Modifier.clickable(onClick = onBack).padding(12.dp), fontSize = 20.sp, color = Navy)
            Text(title, fontWeight = FontWeight.Bold, fontSize = 20.sp, modifier = Modifier.padding(start = 4.dp))
        }
        LazyColumn(contentPadding = PaddingValues(horizontal = 16.dp, vertical = 8.dp), verticalArrangement = Arrangement.spacedBy(8.dp), content = content)
    }
}

@Composable
private fun CatalogRow(
    title: String,
    subtitle: String,
    onClick: () -> Unit,
    trailing: String? = null,
) {
    Card(
        onClick = onClick,
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
    ) {
        Row(Modifier.padding(16.dp), verticalAlignment = Alignment.CenterVertically) {
            Column(Modifier.weight(1f)) {
                Text(title, fontWeight = FontWeight.Medium, fontSize = 15.sp)
                Text(subtitle, fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
            if (trailing != null) {
                Text(trailing, color = Navy, fontWeight = FontWeight.Bold)
            } else {
                Icon(Icons.AutoMirrored.Filled.ArrowForward, null, tint = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        }
    }
}

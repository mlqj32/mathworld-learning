package com.mathworld.nativeapp.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.mathworld.nativeapp.ui.theme.Navy
import com.mathworld.nativeapp.ui.theme.SegmentJunior
import com.mathworld.nativeapp.ui.theme.SegmentPrimary
import com.mathworld.nativeapp.ui.theme.SegmentSenior
import com.mathworld.nativeapp.ui.theme.SegmentUniversity

data class SegmentMeta(
    val id: String,
    val title: String,
    val desc: String,
    val color: Color,
    val emoji: String,
)

val SEGMENT_CATALOG = listOf(
    SegmentMeta("primary", "小学", "1–6 年级 · 人教版", SegmentPrimary, "📐"),
    SegmentMeta("junior", "初中", "7–9 年级 · 人教版", SegmentJunior, "📏"),
    SegmentMeta("senior", "高中", "人教A版 2019", SegmentSenior, "📊"),
    SegmentMeta("university", "大学", "高数 · 线代 · 概率", SegmentUniversity, "∑"),
)

@Composable
fun SegmentCatalogHeader(totalSections: Int, modifier: Modifier = Modifier) {
    Column(
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(20.dp))
            .background(Brush.linearGradient(listOf(Navy, Color(0xFF2A5082))))
            .padding(horizontal = 20.dp, vertical = 18.dp),
    ) {
        Text("教材目录", color = Color.White, fontSize = 24.sp, fontWeight = FontWeight.Bold)
        Text(
            "按学段浏览 · 全库 $totalSections 节",
            color = Color.White.copy(alpha = 0.88f),
            fontSize = 14.sp,
            modifier = Modifier.padding(top = 6.dp),
        )
    }
}

/**
 * 2×2 网格撑满剩余屏幕高度，避免卡片挤在左侧、下方大面积留白。
 */
@Composable
fun SegmentCatalogFillGrid(
    segments: List<SegmentMeta>,
    sectionCountOf: (String) -> Int,
    gradeCountOf: (String) -> Int,
    progressOf: (String) -> Pair<Int, Int>,
    onSegment: (String) -> Unit,
    modifier: Modifier = Modifier,
) {
    val rows = segments.chunked(2)
    Column(
        modifier = modifier.fillMaxSize(),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        rows.forEach { rowSegments ->
            Row(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
            ) {
                rowSegments.forEach { seg ->
                    SegmentCatalogTile(
                        seg = seg,
                        sectionCount = sectionCountOf(seg.id),
                        gradeCount = gradeCountOf(seg.id),
                        progress = progressOf(seg.id),
                        onClick = { onSegment(seg.id) },
                        modifier = Modifier
                            .weight(1f)
                            .fillMaxHeight(),
                    )
                }
                if (rowSegments.size == 1) {
                    Spacer(Modifier.weight(1f))
                }
            }
        }
    }
}

@Composable
private fun SegmentCatalogTile(
    seg: SegmentMeta,
    sectionCount: Int,
    gradeCount: Int,
    progress: Pair<Int, Int>,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val (done, total) = progress
    val pct = if (total > 0) done.toFloat() / total else 0f

    Card(
        onClick = onClick,
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        elevation = CardDefaults.cardElevation(defaultElevation = 3.dp),
    ) {
        Box(
            Modifier
                .fillMaxSize()
                .background(
                    Brush.linearGradient(
                        listOf(
                            seg.color.copy(alpha = 0.14f),
                            seg.color.copy(alpha = 0.04f),
                            MaterialTheme.colorScheme.surface,
                        ),
                    ),
                )
                .padding(16.dp),
        ) {
            Column(
                Modifier.fillMaxSize(),
                verticalArrangement = Arrangement.SpaceBetween,
            ) {
                Column {
                    Text(seg.emoji, fontSize = 36.sp)
                    Spacer(Modifier.height(10.dp))
                    Text(
                        seg.title,
                        fontWeight = FontWeight.Bold,
                        fontSize = 20.sp,
                        color = seg.color,
                    )
                    Text(
                        seg.desc,
                        fontSize = 13.sp,
                        lineHeight = 18.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.padding(top = 4.dp),
                    )
                    Text(
                        "$gradeCount 册 · $sectionCount 节",
                        fontSize = 12.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.padding(top = 8.dp),
                    )
                }

                Column {
                    LinearProgressIndicator(
                        progress = { pct },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(6.dp)
                            .clip(RoundedCornerShape(3.dp)),
                        color = seg.color,
                        trackColor = seg.color.copy(alpha = 0.18f),
                    )
                    Row(
                        Modifier
                            .fillMaxWidth()
                            .padding(top = 8.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Text(
                            "已读 $done / $total",
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Medium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                        Icon(
                            Icons.AutoMirrored.Filled.ArrowForward,
                            contentDescription = null,
                            tint = seg.color,
                        )
                    }
                }
            }
        }
    }
}

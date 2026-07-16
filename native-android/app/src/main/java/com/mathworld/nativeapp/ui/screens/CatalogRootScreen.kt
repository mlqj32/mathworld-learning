package com.mathworld.nativeapp.ui.screens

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
import com.mathworld.nativeapp.ui.AppInfo
import com.mathworld.nativeapp.ui.MathWorldViewModel
import com.mathworld.nativeapp.ui.components.SEGMENT_CATALOG
import com.mathworld.nativeapp.ui.theme.Gold
import com.mathworld.nativeapp.ui.theme.Navy

@Composable
fun CatalogRootScreen(vm: MathWorldViewModel, onSegment: (String) -> Unit) {
    val sections by vm.sections.collectAsState()
    val progressMap by vm.allProgress.collectAsState()
    val tocSegments by vm.segments.collectAsState()

    val segments = remember(tocSegments) {
        val ids = tocSegments.map { it.id }.toSet()
        if (ids.isEmpty()) SEGMENT_CATALOG else SEGMENT_CATALOG.filter { it.id in ids }
    }
    val stats = remember(sections, progressMap) {
        SEGMENT_CATALOG.associate { seg ->
            val segSections = sections.filter { it.segmentId == seg.id }
            val done = segSections.count { (progressMap[it.id] ?: 0f) >= 100f }
            seg.id to (done to segSections.size)
        }
    }
    val gradeCounts = remember(tocSegments) {
        tocSegments.associate { it.id to (it.children?.size ?: 0) }
    }

    Column(
        Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .padding(horizontal = 16.dp, vertical = 10.dp),
    ) {
        Column(
            Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(20.dp))
                .background(Brush.linearGradient(listOf(Navy, Color(0xFF2A5082))))
                .padding(20.dp),
        ) {
            Row(
                Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text("教材目录", color = Color.White, fontSize = 24.sp, fontWeight = FontWeight.Bold)
                Text(
                    AppInfo.VERSION_LABEL,
                    color = Gold,
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier
                        .background(Gold.copy(0.2f), RoundedCornerShape(8.dp))
                        .padding(horizontal = 8.dp, vertical = 4.dp),
                )
            }
            Text(
                "按学段浏览 · 全库 ${vm.sectionCount()} 节",
                color = Color.White.copy(0.88f),
                fontSize = 14.sp,
                modifier = Modifier.padding(top = 6.dp),
            )
        }

        Spacer(Modifier.height(14.dp))

        Column(
            Modifier
                .weight(1f)
                .fillMaxWidth(),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            segments.chunked(2).forEach { row ->
                Row(
                    Modifier
                        .weight(1f)
                        .fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(12.dp),
                ) {
                    row.forEach { seg ->
                        val (done, total) = stats[seg.id] ?: (0 to 0)
                        val pct = if (total > 0) done.toFloat() / total else 0f
                        CatalogTile(
                            seg = seg,
                            gradeCount = gradeCounts[seg.id] ?: 0,
                            sectionCount = vm.segmentSectionCount(seg.id),
                            done = done,
                            progress = pct,
                            onClick = { onSegment(seg.id) },
                            modifier = Modifier
                                .weight(1f)
                                .fillMaxHeight(),
                        )
                    }
                    if (row.size == 1) {
                        Spacer(Modifier.weight(1f))
                    }
                }
            }
        }
    }
}

@Composable
private fun CatalogTile(
    seg: com.mathworld.nativeapp.ui.components.SegmentMeta,
    gradeCount: Int,
    sectionCount: Int,
    done: Int,
    progress: Float,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
) {
    Card(
        onClick = onClick,
        modifier = modifier,
        shape = RoundedCornerShape(20.dp),
        elevation = CardDefaults.cardElevation(4.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
    ) {
        Box(
            Modifier
                .fillMaxSize()
                .background(
                    Brush.verticalGradient(
                        listOf(
                            seg.color.copy(alpha = 0.18f),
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
                    Text(seg.emoji, fontSize = 38.sp)
                    Spacer(Modifier.height(8.dp))
                    Text(seg.title, fontWeight = FontWeight.Bold, fontSize = 22.sp, color = seg.color)
                    Text(
                        seg.desc.replace("\n", " · "),
                        fontSize = 13.sp,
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
                        progress = { progress },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(6.dp)
                            .clip(RoundedCornerShape(3.dp)),
                        color = seg.color,
                        trackColor = seg.color.copy(0.15f),
                    )
                    Row(
                        Modifier
                            .fillMaxWidth()
                            .padding(top = 8.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Text("已读 $done", fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        Icon(Icons.AutoMirrored.Filled.ArrowForward, null, tint = seg.color)
                    }
                }
            }
        }
    }
}

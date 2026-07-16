package com.mathworld.nativeapp.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.mathworld.nativeapp.data.model.TopicContent
import com.mathworld.nativeapp.ui.components.LatexNormalizer
import com.mathworld.nativeapp.ui.components.MathText
import com.mathworld.nativeapp.ui.theme.Navy
import com.mathworld.nativeapp.ui.theme.WarningBg
import com.mathworld.nativeapp.ui.theme.WarningBorder

private val DIFFICULTY = listOf("", "基础认读", "运算应用", "单章综合", "综合提高", "证明综合")

/** 纯 Compose 阅读页（无 WebView，保证不闪退） */
@Composable
fun ReaderComposeFallback(
    content: TopicContent,
    tab: Int,
    modifier: Modifier = Modifier,
    onNavigate: (String) -> Unit = {},
    sectionTitleResolver: (String) -> String? = { null },
) {
    LazyColumn(
        modifier = modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        when (tab) {
            0 -> {
                item {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        FallbackBadge("难度 ${content.difficulty}")
                        FallbackBadge(DIFFICULTY.getOrElse(content.difficulty) { "" })
                        FallbackBadge("约 ${content.readingTimeMinutes} 分钟")
                    }
                }
                item {
                    Card(shape = RoundedCornerShape(16.dp)) {
                        MathText(content.summary, fontSizeSp = 16f, modifier = Modifier.padding(16.dp))
                    }
                }
                if (!content.formulas.isNullOrEmpty()) {
                    item { FallbackSectionTitle("核心公式") }
                    items(content.formulas.orEmpty()) { f ->
                        Card(
                            shape = RoundedCornerShape(12.dp),
                            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.primaryContainer.copy(0.3f)),
                        ) {
                            MathText(
                                LatexNormalizer.wrapLatex(f),
                                fontSizeSp = 17f,
                                modifier = Modifier.padding(16.dp).fillMaxWidth(),
                                fontWeight = FontWeight.Medium,
                            )
                        }
                    }
                }
            }
            1 -> {
                itemsIndexed(
                    content.concepts.filter { it.name.isNotBlank() },
                    key = { i, c -> "concept-$i-${c.name}" },
                ) { i, c ->
                    Card(shape = RoundedCornerShape(16.dp)) {
                        Column(Modifier.padding(16.dp)) {
                            Text("${i + 1}. ${c.name}", fontWeight = FontWeight.Bold, fontSize = 16.sp, color = Navy)
                            FallbackLabelBlock("定义", c.definition)
                            FallbackLabelBlock("直观", c.intuition)
                            c.formula?.let { FallbackLabelBlock("公式", it) }
                            if (c.example.isNotBlank()) FallbackLabelBlock("例题", c.example)
                            c.counterexample?.takeIf { it.isNotBlank() }?.let { FallbackLabelBlock("反例", it) }
                        }
                    }
                }
            }
            2 -> {
                items(content.keyPoints, key = { it.hashCode() }) { point ->
                    Card(shape = RoundedCornerShape(12.dp)) {
                        Row(Modifier.padding(14.dp)) {
                            Text("•", color = Navy, fontWeight = FontWeight.Bold)
                            MathText(point, modifier = Modifier.padding(start = 8.dp))
                        }
                    }
                }
            }
            3 -> {
                itemsIndexed(content.typicalProblems, key = { i, _ -> "problem-$i" }) { i, p ->
                    Card(shape = RoundedCornerShape(16.dp)) {
                        Column(Modifier.padding(16.dp)) {
                            Text("题 ${i + 1}", fontWeight = FontWeight.Bold, color = Navy)
                            FallbackLabelBlock("题目", p.question)
                            FallbackLabelBlock("思路", p.approach)
                            FallbackLabelBlock("解答", p.solution)
                        }
                    }
                }
            }
            4 -> {
                items(content.commonMistakes, key = { it.mistake.hashCode() }) { m ->
                    Card(
                        shape = RoundedCornerShape(12.dp),
                        colors = CardDefaults.cardColors(containerColor = WarningBg),
                    ) {
                        Column(Modifier.padding(14.dp)) {
                            MathText(m.mistake, fontWeight = FontWeight.Medium)
                            MathText(m.reason, fontSizeSp = 14f, modifier = Modifier.padding(top = 6.dp))
                        }
                    }
                }
                if (content.relatedTopics.isNotEmpty()) {
                    item { FallbackSectionTitle("关联知识") }
                    items(content.relatedTopics) { rid ->
                        sectionTitleResolver(rid)?.let { title ->
                            Card(onClick = { onNavigate(rid) }, shape = RoundedCornerShape(10.dp)) {
                                Text(title, Modifier.padding(12.dp), fontSize = 14.sp)
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun FallbackLabelBlock(label: String, body: String) {
    if (body.isBlank()) return
    Column(Modifier.padding(vertical = 4.dp)) {
        Text(label, fontSize = 12.sp, fontWeight = FontWeight.SemiBold, color = MaterialTheme.colorScheme.onSurfaceVariant)
        MathText(body, fontSizeSp = 14f)
    }
}

@Composable
private fun FallbackSectionTitle(text: String) {
    Text(text, fontWeight = FontWeight.Bold, fontSize = 17.sp, color = Navy, modifier = Modifier.padding(vertical = 4.dp))
}

@Composable
private fun FallbackBadge(text: String) {
    Text(
        text,
        fontSize = 11.sp,
        color = Navy,
        modifier = Modifier
            .padding(0.dp)
            .padding(horizontal = 0.dp),
    )
}

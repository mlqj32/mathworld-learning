package com.mathworld.nativeapp.ui.components

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

/** WebView 不可用时的纯文本兜底（不闪退） */
@Composable
fun MathText(
    text: String,
    modifier: Modifier = Modifier,
    fontSizeSp: Float = 15f,
    fontWeight: FontWeight? = null,
) {
    val display = remember(text) {
        runCatching { LatexNormalizer.toReadableMixed(text) }.getOrDefault(text)
    }
    Text(
        text = display,
        modifier = modifier,
        fontSize = fontSizeSp.sp,
        fontWeight = fontWeight,
        color = MaterialTheme.colorScheme.onSurface,
        lineHeight = (fontSizeSp * 1.55f).sp,
    )
}

package com.mathworld.nativeapp.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val LightColors = lightColorScheme(
    primary = Navy,
    onPrimary = Color.White,
    primaryContainer = Color(0xFFDCE6F2),
    secondary = Gold,
    onSecondary = Ink,
    background = Cream,
    onBackground = Ink,
    surface = CardBg,
    onSurface = Ink,
    surfaceVariant = Color(0xFFF0EDE8),
    onSurfaceVariant = Muted,
    outline = Color(0xFFE5E0D8),
)

private val DarkColors = darkColorScheme(
    primary = Color(0xFF8AB4F0),
    onPrimary = Color(0xFF0D1B2A),
    primaryContainer = NavyLight,
    secondary = Gold,
    background = Color(0xFF121820),
    onBackground = Color(0xFFE8E6E3),
    surface = Color(0xFF1A2332),
    onSurface = Color(0xFFE8E6E3),
    surfaceVariant = Color(0xFF243044),
    onSurfaceVariant = Color(0xFF9CA3AF),
    outline = Color(0xFF3D4F66),
)

@Composable
fun MathWorldTheme(darkTheme: Boolean = isSystemInDarkTheme(), content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = if (darkTheme) DarkColors else LightColors,
        content = content,
    )
}

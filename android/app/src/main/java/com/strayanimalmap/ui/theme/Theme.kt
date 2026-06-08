package com.strayanimalmap.ui.theme

import android.app.Activity
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.dynamicDarkColorScheme
import androidx.compose.material3.dynamicLightColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.platform.LocalContext

private val DarkColors = darkColorScheme(
    primary = Amber,
    secondary = Ink,
    tertiary = InkMuted,
    background = Surface,
    surface = SurfaceElevated,
    onPrimary = Surface,
    onSecondary = Surface,
    onTertiary = Surface,
    onBackground = Ink,
    onSurface = Ink,
)

private val LightColors = lightColorScheme(
    primary = Amber,
    secondary = Surface,
    tertiary = SurfaceElevated,
)

@Composable
fun RescueTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    dynamicColor: Boolean = false,
    content: @Composable () -> Unit,
) {
    val context = LocalContext.current
    val colors = when {
        dynamicColor && darkTheme -> dynamicDarkColorScheme(context)
        dynamicColor && !darkTheme -> dynamicLightColorScheme(context)
        darkTheme -> DarkColors
        else -> LightColors
    }

    MaterialTheme(
        colorScheme = colors,
        typography = RescueTypography,
        content = content,
    )
}

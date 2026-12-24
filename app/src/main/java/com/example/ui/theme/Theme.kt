package com.example.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.unit.dp

private val DarkColorScheme = darkColorScheme(
    primary = SaffronLight,
    onPrimary = SaffronDarkOnPrimary,
    primaryContainer = SaffronDarkContainer,
    onPrimaryContainer = SaffronDarkOnContainer,
    secondary = TealLight,
    onSecondary = TealDarkOnSecondary,
    secondaryContainer = TealDarkContainer,
    onSecondaryContainer = TealDarkOnContainer,
    tertiary = VermilionLight,
    onTertiary = VermilionDarkOnTertiary,
    tertiaryContainer = VermilionDarkContainer,
    onTertiaryContainer = VermilionDarkOnContainer,
    background = TempleObsidian,
    onBackground = WarmIvoryText,
    surface = TempleObsidian,
    onSurface = WarmIvoryText,
    surfaceVariant = BronzeSurfaceVariant,
    onSurfaceVariant = SandstoneMuted,
    surfaceContainerLowest = TempleObsidian,
    surfaceContainerLow = MahoganySurface,
    surfaceContainer = BronzeSurfaceVariant,
    surfaceContainerHigh = ColorTokens.DarkSurfaceHigh,
    surfaceContainerHighest = ColorTokens.DarkSurfaceHighest,
    outline = BronzeOutline,
    outlineVariant = BronzeOutlineVariant,
)

private val LightColorScheme = lightColorScheme(
    primary = SindoorPrimary,
    onPrimary = SindoorOnPrimary,
    primaryContainer = SindoorContainer,
    onPrimaryContainer = SindoorOnContainer,
    secondary = PeacockTeal,
    onSecondary = PeacockOnSecondary,
    secondaryContainer = PeacockContainer,
    onSecondaryContainer = PeacockOnContainer,
    tertiary = SaffronGold,
    onTertiary = SaffronOnTertiary,
    tertiaryContainer = SaffronContainer,
    onTertiaryContainer = SaffronOnContainer,
    background = IvoryBackground,
    onBackground = ObsidianText,
    surface = IvoryBackground,
    onSurface = ObsidianText,
    surfaceVariant = WarmSandVariant,
    onSurfaceVariant = StoneMutedText,
    surfaceContainerLowest = CardWhite,
    surfaceContainerLow = WarmSandSurface,
    surfaceContainer = WarmSandSurface,
    surfaceContainerHigh = WarmSandVariant,
    surfaceContainerHighest = ColorTokens.LightSurfaceHighest,
    outline = WarmOutline,
    outlineVariant = WarmOutlineVariant,
)

private object ColorTokens {
    val DarkSurfaceHigh = androidx.compose.ui.graphics.Color(0xFF392820)
    val DarkSurfaceHighest = androidx.compose.ui.graphics.Color(0xFF453228)
    val LightSurfaceHighest = androidx.compose.ui.graphics.Color(0xFFE2D6C6)
}

val JyotirlingaShapes = Shapes(
    extraSmall = RoundedCornerShape(6.dp),
    small = RoundedCornerShape(10.dp),
    medium = RoundedCornerShape(16.dp),
    large = RoundedCornerShape(22.dp),
    extraLarge = RoundedCornerShape(28.dp),
)

@Composable
fun JyotirlingaTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit,
) {
    val colorScheme = if (darkTheme) DarkColorScheme else LightColorScheme

    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        shapes = JyotirlingaShapes,
        content = content,
    )
}

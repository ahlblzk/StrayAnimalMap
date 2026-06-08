package com.strayanimalmap.ui.screens

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.strayanimalmap.data.Animal
import com.strayanimalmap.data.RescueUiState
import com.strayanimalmap.ui.components.SectionHeader

@Composable
fun MapScreen(state: RescueUiState) {
    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        item {
            SectionHeader("地图巡护", "用轻量坐标面板呈现现场密度和紧急点位")
        }
        item {
            FieldMap(animals = state.animals)
        }
        item {
            SectionHeader("附近点位", "按紧急程度优先查看")
        }
        items(state.animals.sortedByDescending { it.urgency == "urgent" }) { animal ->
            MapAnimalCard(animal)
        }
    }
}

@Composable
private fun FieldMap(animals: List<Animal>) {
    val accent = MaterialTheme.colorScheme.primary
    val surface = MaterialTheme.colorScheme.surfaceContainerHigh
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(260.dp)
            .background(surface, RoundedCornerShape(24.dp))
            .padding(18.dp),
    ) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val gridColor = Color.White.copy(alpha = 0.08f)
            for (index in 1..4) {
                val x = size.width * index / 5f
                val y = size.height * index / 5f
                drawLine(gridColor, Offset(x, 0f), Offset(x, size.height), strokeWidth = 1f)
                drawLine(gridColor, Offset(0f, y), Offset(size.width, y), strokeWidth = 1f)
            }
            drawRoundRect(color = accent.copy(alpha = 0.12f), style = Stroke(width = 2f))
            animals.forEachIndexed { index, animal ->
                val x = size.width * (0.18f + (index * 0.24f) % 0.64f)
                val y = size.height * if (animal.urgency == "urgent") 0.38f else 0.62f
                drawCircle(
                    color = if (animal.urgency == "urgent") accent else accent.copy(alpha = 0.6f),
                    radius = if (animal.urgency == "urgent") 12f else 8f,
                    center = Offset(x, y),
                )
            }
        }
        Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
            Text("现场热区", fontWeight = FontWeight.SemiBold)
            Text("紧急点位使用更大的琥珀标记", color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
    }
}

@Composable
private fun MapAnimalCard(animal: Animal) {
    Card(colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainerHigh)) {
        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Text(animal.name, fontWeight = FontWeight.SemiBold)
            Text("${animal.species} · ${animal.trait}", color = MaterialTheme.colorScheme.onSurfaceVariant)
            Text(animal.location, color = MaterialTheme.colorScheme.primary)
            Text("状态 ${animal.status} · 线索 ${animal.sightings} · 关注 ${animal.followers}")
        }
    }
}

package com.strayanimalmap.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.ElevatedCard
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.strayanimalmap.data.RescueUiState
import com.strayanimalmap.ui.components.MetricCard
import com.strayanimalmap.ui.components.SectionHeader

@Composable
fun DashboardScreen(
    state: RescueUiState,
    onProfile: () -> Unit,
    onSettings: () -> Unit,
) {
    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        item {
            ElevatedCard {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    Text("今天的现场比昨天更稳了一点。", style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.SemiBold)
                    Text("先看总览，再决定要先推哪一条线索。", color = MaterialTheme.colorScheme.onSurfaceVariant)
                    Row(horizontalArrangement = Arrangement.spacedBy(12.dp), verticalAlignment = Alignment.CenterVertically) {
                        Button(onClick = onProfile) { Text("个人中心") }
                        Button(onClick = onSettings) { Text("设置") }
                    }
                }
            }
        }
        item {
            SectionHeader("运营概览", "一眼看懂当前压力点")
        }
        items(state.metrics) { metric ->
            MetricCard(metric.label, metric.value, metric.delta)
        }
        item {
            SectionHeader("高优先级", "今天需要优先处置的现场")
        }
        items(state.animals.filter { it.urgency == "urgent" }.ifEmpty { state.animals.take(1) }) { animal ->
            ElevatedCard {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(animal.name, fontWeight = FontWeight.SemiBold)
                    Text("${animal.species} · ${animal.location}", color = MaterialTheme.colorScheme.onSurfaceVariant)
                    Text("线索 ${animal.sightings} · 关注 ${animal.followers}", color = MaterialTheme.colorScheme.primary)
                }
            }
        }
    }
}

package com.strayanimalmap.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.AssistChip
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.strayanimalmap.data.Animal
import com.strayanimalmap.data.FeedItem
import com.strayanimalmap.data.RescueReport
import com.strayanimalmap.data.RescueTask

@Composable
fun SectionHeader(title: String, subtitle: String, actionLabel: String? = null, onAction: (() -> Unit)? = null) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Column(modifier = Modifier.weight(1f)) {
            Text(title, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.SemiBold)
            Text(subtitle, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
        if (actionLabel != null && onAction != null) {
            TextButton(onClick = onAction) {
                Text(actionLabel)
            }
        }
    }
}

@Composable
fun MetricCard(label: String, value: String, delta: String) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainerHighest),
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(label, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Text(value, style = MaterialTheme.typography.headlineMedium, fontWeight = FontWeight.Bold)
            Text(delta, color = MaterialTheme.colorScheme.primary)
        }
    }
}

@Composable
fun AnimalCard(animal: Animal, onFollowToggle: () -> Unit) {
    Card(colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainerHigh)) {
        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
            Row(horizontalArrangement = Arrangement.SpaceBetween, modifier = Modifier.fillMaxWidth()) {
                Column(modifier = Modifier.weight(1f)) {
                    Text(animal.name, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.SemiBold)
                    Text("${animal.species} · ${animal.trait}", color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                AssistChip(onClick = onFollowToggle, label = { Text(if (animal.followed) "已关注" else "关注") })
            }
            Text(animal.location, color = MaterialTheme.colorScheme.primary)
            Text("线索 ${animal.sightings} · 关注 ${animal.followers} · ${animal.updatedAt}")
        }
    }
}

@Composable
fun TaskCard(task: RescueTask, onComplete: () -> Unit) {
    Card(colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainerHigh)) {
        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                Column(modifier = Modifier.weight(1f)) {
                    Text(task.title, fontWeight = FontWeight.SemiBold)
                    Text("${task.assignee} · ${task.dueAt}", color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                Text(task.status, color = MaterialTheme.colorScheme.primary)
            }
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                AssistChip(onClick = {}, label = { Text(task.priority) })
                if (task.status != "done") {
                    TextButton(onClick = onComplete) { Text("完成") }
                }
            }
        }
    }
}

@Composable
fun ReportCard(report: RescueReport) {
    Card(colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainerHigh)) {
        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                Text(report.title, fontWeight = FontWeight.SemiBold, modifier = Modifier.weight(1f))
                Text(report.status, color = MaterialTheme.colorScheme.primary)
            }
            Text(report.location, color = MaterialTheme.colorScheme.primary)
            Text(report.detail, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Text("${report.reporter} · ${report.createdAt}", color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
    }
}

@Composable
fun FeedCard(feedItem: FeedItem) {
    Card(colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainerHigh)) {
        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
            Text(feedItem.kind, color = MaterialTheme.colorScheme.primary)
            Text(feedItem.title, fontWeight = FontWeight.SemiBold)
            Text(feedItem.body, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Text(feedItem.createdAt, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
    }
}

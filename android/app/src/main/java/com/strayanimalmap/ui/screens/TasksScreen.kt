package com.strayanimalmap.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.unit.dp
import com.strayanimalmap.data.RescueUiState
import com.strayanimalmap.ui.components.SectionHeader
import com.strayanimalmap.ui.components.TaskCard

@Composable
fun TasksScreen(
    state: RescueUiState,
    onComplete: (String) -> Unit,
) {
    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        item { SectionHeader("任务调度", "把现场处理和回执放在一起看") }
        items(state.tasks) { task ->
            TaskCard(task = task, onComplete = { onComplete(task.id) })
        }
    }
}

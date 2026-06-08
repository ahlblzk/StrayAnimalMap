package com.strayanimalmap.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.strayanimalmap.data.Animal
import com.strayanimalmap.data.RescueUiState
import com.strayanimalmap.ui.components.AnimalCard
import com.strayanimalmap.ui.components.SectionHeader

@Composable
fun AnimalsScreen(
    state: RescueUiState,
    onFollow: (String) -> Unit,
) {
    var query by rememberSaveable { mutableStateOf("") }
    val animals = state.animals.filter {
        query.isBlank() || it.name.contains(query, ignoreCase = true) || it.location.contains(query, ignoreCase = true)
    }

    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        item {
            SectionHeader("动物档案", "按现场、状态和关注关系管理档案")
        }
        item {
            OutlinedTextField(
                modifier = Modifier.fillMaxWidth(),
                value = query,
                onValueChange = { query = it },
                label = { Text("搜索动物或地点") },
                singleLine = true,
            )
        }
        items(animals) { animal ->
            AnimalCard(animal = animal, onFollowToggle = { onFollow(animal.id) })
        }
    }
}

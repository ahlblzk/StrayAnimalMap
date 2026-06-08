package com.strayanimalmap.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.runtime.Composable
import androidx.compose.ui.unit.dp
import com.strayanimalmap.data.RescueUiState
import com.strayanimalmap.ui.components.FeedCard
import com.strayanimalmap.ui.components.SectionHeader

@Composable
fun FeedScreen(state: RescueUiState) {
    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        item { SectionHeader("社区动态", "最新现场、回执和志愿者更新") }
        items(state.feed) { feedItem ->
            FeedCard(feedItem)
        }
    }
}

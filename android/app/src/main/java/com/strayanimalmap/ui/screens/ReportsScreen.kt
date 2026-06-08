package com.strayanimalmap.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.strayanimalmap.data.RescueUiState
import com.strayanimalmap.ui.components.ReportCard
import com.strayanimalmap.ui.components.SectionHeader

@Composable
fun ReportsScreen(
    state: RescueUiState,
    onSubmit: (String, String, String) -> Unit,
) {
    var title by rememberSaveable { mutableStateOf("") }
    var location by rememberSaveable { mutableStateOf("") }
    var detail by rememberSaveable { mutableStateOf("") }

    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        item { SectionHeader("线索审核", "先上报，再复核，再分发") }
        item {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                OutlinedTextField(modifier = Modifier.fillMaxWidth(), value = title, onValueChange = { title = it }, label = { Text("标题") }, singleLine = true)
                OutlinedTextField(modifier = Modifier.fillMaxWidth(), value = location, onValueChange = { location = it }, label = { Text("地点") }, singleLine = true)
                OutlinedTextField(modifier = Modifier.fillMaxWidth(), value = detail, onValueChange = { detail = it }, label = { Text("详情") }, minLines = 3)
                Button(
                    onClick = {
                        onSubmit(title, location, detail)
                        title = ""
                        location = ""
                        detail = ""
                    },
                    enabled = title.isNotBlank() && location.isNotBlank(),
                ) {
                    Text("提交线索")
                }
            }
        }
        item { SectionHeader("最近线索", "审核队列按时间滚动") }
        items(state.reports) { report ->
            ReportCard(report)
        }
    }
}

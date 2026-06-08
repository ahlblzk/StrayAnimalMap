package com.strayanimalmap

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.lifecycle.viewmodel.compose.viewModel
import com.strayanimalmap.ui.navigation.AppNavGraph
import com.strayanimalmap.ui.state.RescueViewModel
import com.strayanimalmap.ui.theme.RescueTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            RescueTheme {
                val viewModel: RescueViewModel = viewModel(factory = RescueViewModel.Factory)
                AppNavGraph(viewModel = viewModel)
            }
        }
    }
}

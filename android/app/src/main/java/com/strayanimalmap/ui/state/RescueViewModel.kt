package com.strayanimalmap.ui.state

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.strayanimalmap.data.ApiRescueRepository
import com.strayanimalmap.data.InMemoryRescueRepository
import com.strayanimalmap.data.RescueRepository
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

class RescueViewModel(private val repository: RescueRepository) : ViewModel() {
    val uiState = repository.state.stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000),
        initialValue = repository.state.value,
    )

    fun toggleFollow(animalId: String) {
        viewModelScope.launch { repository.toggleFollow(animalId) }
    }

    fun submitReport(title: String, location: String, detail: String) {
        viewModelScope.launch { repository.submitReport(title, location, detail) }
    }

    fun completeTask(taskId: String) {
        viewModelScope.launch { repository.completeTask(taskId) }
    }

    init {
        viewModelScope.launch { repository.refresh() }
    }

    companion object {
        val Factory: ViewModelProvider.Factory = object : ViewModelProvider.Factory {
            @Suppress("UNCHECKED_CAST")
            override fun <T : ViewModel> create(modelClass: Class<T>): T {
                return RescueViewModel(ApiRescueRepository(fallback = InMemoryRescueRepository())) as T
            }
        }
    }
}

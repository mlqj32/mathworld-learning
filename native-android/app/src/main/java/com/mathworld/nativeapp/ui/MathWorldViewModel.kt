package com.mathworld.nativeapp.ui

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.mathworld.nativeapp.data.ContentRepository
import com.mathworld.nativeapp.data.UserPreferences
import com.mathworld.nativeapp.data.model.FlatSection
import com.mathworld.nativeapp.data.model.SearchHit
import com.mathworld.nativeapp.data.model.TocNode
import com.mathworld.nativeapp.data.model.TopicContent
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

class MathWorldViewModel(app: Application) : AndroidViewModel(app) {
    val repository = ContentRepository(app)
    val prefs = UserPreferences(app)

    private val _ready = MutableStateFlow(false)
    val ready = _ready.asStateFlow()

    private val _sections = MutableStateFlow<List<FlatSection>>(emptyList())
    val sections: StateFlow<List<FlatSection>> = _sections.asStateFlow()

    private val _segments = MutableStateFlow<List<TocNode>>(emptyList())
    val segments: StateFlow<List<TocNode>> = _segments.asStateFlow()

    val lastReadId = prefs.lastReadId.stateIn(viewModelScope, SharingStarted.Eagerly, null)
    val bookmarks = prefs.bookmarks.stateIn(viewModelScope, SharingStarted.Eagerly, emptySet())
    val darkMode = prefs.darkMode.stateIn(viewModelScope, SharingStarted.Eagerly, false)
    val allProgress = prefs.allProgress.stateIn(viewModelScope, SharingStarted.Eagerly, emptyMap())

    private val _searchResults = MutableStateFlow<List<SearchHit>>(emptyList())
    val searchResults = _searchResults.asStateFlow()

    private var searchJob: Job? = null

    init {
        viewModelScope.launch {
            repository.loadToc()
            _segments.value = repository.segments()
            _sections.value = repository.flatSections()
            repository.loadSearchIndex()
            _ready.value = true
        }
    }

    fun search(query: String) {
        searchJob?.cancel()
        val q = query.trim()
        if (q.isEmpty()) {
            _searchResults.value = emptyList()
            return
        }
        searchJob = viewModelScope.launch {
            delay(200)
            _searchResults.value = repository.search(q)
        }
    }

    suspend fun loadTopic(id: String): TopicContent = repository.loadTopic(id)

    suspend fun loadTopicHtml(id: String, tab: Int): String = repository.loadTopicHtml(id, tab)

    fun markRead(id: String) {
        viewModelScope.launch {
            prefs.setLastRead(id)
            prefs.setProgress(id, 100f)
        }
    }

    fun toggleBookmark(id: String) {
        viewModelScope.launch { prefs.toggleBookmark(id) }
    }

    fun toggleDarkMode() {
        viewModelScope.launch { prefs.setDarkMode(!darkMode.value) }
    }

    fun sectionById(id: String): FlatSection? = _sections.value.firstOrNull { it.id == id }

    fun segmentNode(id: String) = repository.segmentNode(id)

    fun segmentSectionCount(id: String) = repository.segmentSectionCount(id)

    fun sectionCount(): Int = repository.sectionCount()
}

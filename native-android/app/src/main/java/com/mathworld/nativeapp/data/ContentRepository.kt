package com.mathworld.nativeapp.data

import android.content.Context
import com.mathworld.nativeapp.data.model.FlatSection
import com.mathworld.nativeapp.data.model.SearchHit
import com.mathworld.nativeapp.data.model.SearchIndexDocument
import com.mathworld.nativeapp.data.model.TocDocument
import com.mathworld.nativeapp.data.model.TocNode
import com.mathworld.nativeapp.data.model.TopicContent
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import kotlinx.serialization.json.Json

class ContentRepository(context: Context) {
    private val assets = context.assets
    private val json = Json {
        ignoreUnknownKeys = true
        coerceInputValues = true
        isLenient = true
    }

    private var tocCache: TocDocument? = null
    private var flatSectionsCache: List<FlatSection>? = null
    private var searchIndexCache: SearchIndexDocument? = null
    private val topicCache = mutableMapOf<String, TopicContent>()

    suspend fun loadToc(): TocDocument = withContext(Dispatchers.IO) {
        tocCache ?: run {
            assets.open("content/toc.json").use { stream ->
                json.decodeFromString<TocDocument>(stream.readBytes().decodeToString())
            }.also { tocCache = it }
        }
    }

    suspend fun flatSections(): List<FlatSection> = withContext(Dispatchers.Default) {
        flatSectionsCache ?: TocUtils.flattenSections(loadToc().tree).also { flatSectionsCache = it }
    }

    suspend fun loadTopic(sectionId: String): TopicContent = withContext(Dispatchers.IO) {
        topicCache.getOrPut(sectionId) {
            val path = TocUtils.sectionIdToContentPath(sectionId)
            if (path == null) {
                return@getOrPut fallbackTopic(sectionId, "未知章节 ID")
            }
            try {
                assets.open("content/$path").use { stream ->
                    json.decodeFromString<TopicContent>(stream.readBytes().decodeToString())
                }
            } catch (e: Exception) {
                fallbackTopic(sectionId, e.message ?: "解析失败")
            }
        }
    }

    suspend fun loadTopicHtml(sectionId: String, tab: Int): String = withContext(Dispatchers.IO) {
        val path = TocUtils.sectionIdToHtmlPath(sectionId, tab)
            ?: throw IllegalArgumentException("未知章节: $sectionId")
        assets.open(path).use { stream ->
            stream.readBytes().decodeToString()
        }
    }

    private fun fallbackTopic(id: String, reason: String) = TopicContent(
        id = id,
        title = "内容暂不可用",
        summary = "加载异常：$reason",
    )

    suspend fun loadSearchIndex(): SearchIndexDocument = withContext(Dispatchers.IO) {
        searchIndexCache ?: run {
            assets.open("content/search-index.json").use { stream ->
                json.decodeFromString<SearchIndexDocument>(stream.readBytes().decodeToString())
            }.also { searchIndexCache = it }
        }
    }

    suspend fun search(query: String, limit: Int = 40): List<SearchHit> = withContext(Dispatchers.Default) {
        val q = query.trim().lowercase()
        if (q.isEmpty()) return@withContext emptyList()

        val index = loadSearchIndex()
        val fromIndex = index.items.mapNotNull { item ->
            val hay = "${item.title} ${item.summary} ${item.text} ${item.chapter} ${item.grade}".lowercase()
            if (!hay.contains(q)) return@mapNotNull null
            val snippet = (item.summary.ifBlank { item.text }).take(120)
            SearchHit(
                id = item.id,
                title = item.title,
                subtitle = "${item.segment} · ${item.grade}",
                snippet = snippet,
            )
        }

        val sections = flatSections()
        val fromToc = sections.mapNotNull { s ->
            if (!s.title.lowercase().contains(q) &&
                !s.gradeTitle.lowercase().contains(q) &&
                !s.chapterTitle.lowercase().contains(q)
            ) {
                return@mapNotNull null
            }
            SearchHit(
                id = s.id,
                title = s.title,
                subtitle = "${s.segmentTitle} · ${s.gradeTitle}",
                snippet = s.chapterTitle,
            )
        }

        (fromIndex + fromToc)
            .distinctBy { it.id }
            .take(limit)
    }

    fun findNode(id: String): TocNode? = tocCache?.tree?.let { TocUtils.findNodeById(it, id) }

    fun segments(): List<TocNode> = tocCache?.tree.orEmpty()

    fun segmentNode(segmentId: String): TocNode? =
        tocCache?.tree?.firstOrNull { it.id == segmentId }

    fun segmentSectionCount(segmentId: String): Int =
        tocCache?.statistics?.get(segmentId)?.sections ?: 0

    fun sectionCount(): Int = tocCache?.statistics?.get("total")?.sections ?: 599
}

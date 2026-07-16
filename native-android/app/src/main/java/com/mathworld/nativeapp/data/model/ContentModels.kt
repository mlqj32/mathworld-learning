package com.mathworld.nativeapp.data.model

import kotlinx.serialization.Serializable

@Serializable
data class TocDocument(
    val meta: TocMeta = TocMeta(),
    val statistics: Map<String, TocStatistics> = emptyMap(),
    val tree: List<TocNode> = emptyList(),
)

@Serializable
data class TocMeta(
    val project: String = "",
    val version: String = "",
    val generatedAt: String = "",
    val description: String = "",
    val nodeLevels: List<String> = emptyList(),
    val contentLeafLevel: String = "",
    val sources: List<String> = emptyList(),
)

@Serializable
data class TocStatistics(
    val title: String? = null,
    val totalNodes: Int = 0,
    val sections: Int = 0,
)

@Serializable
data class TocNode(
    val id: String,
    val title: String,
    val level: String,
    val children: List<TocNode>? = null,
    val edition: String? = null,
    val isbn: String? = null,
    val note: String? = null,
    val textbookSeries: String? = null,
    val sectionNum: Int? = null,
)

@Serializable
data class TopicContent(
    val id: String,
    val title: String,
    val level: String = "topic",
    val parentSection: String = "",
    val summary: String = "",
    val concepts: List<Concept> = emptyList(),
    val keyPoints: List<String> = emptyList(),
    val formulas: List<String>? = null,
    val typicalProblems: List<TypicalProblem> = emptyList(),
    val commonMistakes: List<CommonMistake> = emptyList(),
    val relatedTopics: List<String> = emptyList(),
    val difficulty: Int = 1,
    val readingTimeMinutes: Int = 5,
)

@Serializable
data class Concept(
    val name: String = "",
    val definition: String = "",
    val intuition: String = "",
    val formula: String? = null,
    val example: String = "",
    val counterexample: String? = null,
)

@Serializable
data class TypicalProblem(
    val question: String = "",
    val approach: String = "",
    val solution: String = "",
)

@Serializable
data class CommonMistake(
    val mistake: String = "",
    val reason: String = "",
)

data class FlatSection(
    val id: String,
    val title: String,
    val segmentId: String,
    val segmentTitle: String,
    val gradeId: String,
    val gradeTitle: String,
    val chapterId: String,
    val chapterTitle: String,
)

@Serializable
data class SearchIndexDocument(
    val generatedAt: String = "",
    val count: Int = 0,
    val items: List<SearchIndexItem> = emptyList(),
)

@Serializable
data class SearchIndexItem(
    val id: String,
    val title: String,
    val summary: String = "",
    val segment: String = "",
    val grade: String = "",
    val chapter: String = "",
    val text: String = "",
)

data class SearchHit(
    val id: String,
    val title: String,
    val subtitle: String,
    val snippet: String,
)

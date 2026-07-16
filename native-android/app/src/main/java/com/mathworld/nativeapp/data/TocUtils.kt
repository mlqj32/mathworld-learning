package com.mathworld.nativeapp.data

import com.mathworld.nativeapp.data.model.FlatSection
import com.mathworld.nativeapp.data.model.TocNode

object TocUtils {
    fun walkToc(
        nodes: List<TocNode>,
        visitor: (TocNode, List<TocNode>) -> Unit,
        ancestors: List<TocNode> = emptyList(),
    ) {
        for (node in nodes) {
            visitor(node, ancestors)
            node.children?.let { walkToc(it, visitor, ancestors + node) }
        }
    }

    fun findNodeById(tree: List<TocNode>, id: String): TocNode? {
        var found: TocNode? = null
        walkToc(tree, visitor = { node, _ ->
            if (node.id == id) found = node
        })
        return found
    }

    fun findPathToNode(tree: List<TocNode>, id: String): List<TocNode> {
        var result = emptyList<TocNode>()
        fun dfs(nodes: List<TocNode>, path: List<TocNode>): Boolean {
            for (node in nodes) {
                val next = path + node
                if (node.id == id) {
                    result = next
                    return true
                }
                if (node.children != null && dfs(node.children, next)) return true
            }
            return false
        }
        dfs(tree, emptyList())
        return result
    }

    fun flattenSections(tree: List<TocNode>): List<FlatSection> {
        val sections = mutableListOf<FlatSection>()
        walkToc(tree, visitor = { node, ancestors ->
            if (node.level != "section") return@walkToc
            val segment = ancestors.firstOrNull { it.level == "segment" } ?: return@walkToc
            val grade = ancestors.firstOrNull { it.level == "grade" } ?: return@walkToc
            val chapter = ancestors.firstOrNull { it.level == "chapter" } ?: return@walkToc
            sections += FlatSection(
                id = node.id,
                title = node.title,
                segmentId = segment.id,
                segmentTitle = segment.title,
                gradeId = grade.id,
                gradeTitle = grade.title,
                chapterId = chapter.id,
                chapterTitle = chapter.title,
            )
        })
        return sections
    }

    fun getAdjacentSections(
        sections: List<FlatSection>,
        currentId: String,
    ): Pair<FlatSection?, FlatSection?> {
        val idx = sections.indexOfFirst { it.id == currentId }
        if (idx == -1) return null to null
        val prev = if (idx > 0) sections[idx - 1] else null
        val next = if (idx < sections.lastIndex) sections[idx + 1] else null
        return prev to next
    }

    fun getGradesBySegment(tree: List<TocNode>, segmentId: String): List<TocNode> =
        tree.firstOrNull { it.id == segmentId }?.children.orEmpty()

    /** section id → content/ 下 JSON 相对路径 */
    fun sectionIdToContentPath(sectionId: String): String? {
        Regex("^primary-g(\\d+)-(up|down)-c(\\d+)-s(\\d+)$").matchEntire(sectionId)?.let {
            return "primary/g${it.groupValues[1]}-${it.groupValues[2]}/c${it.groupValues[3]}-s${it.groupValues[4]}.json"
        }
        Regex("^senior-(bx\\d+|xx\\d+)-c(\\d+)-s(\\d+)$").matchEntire(sectionId)?.let {
            return "senior/${it.groupValues[1]}/c${it.groupValues[2]}-s${it.groupValues[3]}.json"
        }
        Regex("^uni-calc-(up|down)-c(\\d+)-s(\\d+)$").matchEntire(sectionId)?.let {
            return "university/calculus/c${it.groupValues[2]}-s${it.groupValues[3]}.json"
        }
        Regex("^uni-la-c(\\d+)-s(\\d+)$").matchEntire(sectionId)?.let {
            return "university/linear-algebra/c${it.groupValues[1]}-s${it.groupValues[2]}.json"
        }
        Regex("^uni-prob-c(\\d+)-s(\\d+)$").matchEntire(sectionId)?.let {
            return "university/probability/c${it.groupValues[1]}-s${it.groupValues[2]}.json"
        }
        Regex("^junior-g(\\d+)-(up|down)-c(\\d+)-s(\\d+)$").matchEntire(sectionId)?.let {
            return "junior/g${it.groupValues[1]}-${it.groupValues[2]}/c${it.groupValues[3]}-s${it.groupValues[4]}.json"
        }
        return null
    }

    /** section id + tab → 预渲染 HTML 相对路径 */
    fun sectionIdToHtmlPath(sectionId: String, tab: Int): String? {
        val jsonPath = sectionIdToContentPath(sectionId) ?: return null
        return "content-html/${jsonPath.removeSuffix(".json")}-t$tab.html"
    }
}

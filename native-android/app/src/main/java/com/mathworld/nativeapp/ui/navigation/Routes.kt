package com.mathworld.nativeapp.ui.navigation

object Routes {
    const val HOME = "home"
    const val CATALOG = "catalog"
    /** 学段教材表（各册列表），与 Web `/segment/:id` 对齐 */
    const val SEGMENT = "segment/{segmentId}"
    const val CATALOG_GRADE = "catalog/grade/{gradeId}"
    const val CATALOG_CHAPTER = "catalog/chapter/{gradeId}/{chapterId}"
    const val READER = "reader/{sectionId}"
    const val SEARCH = "search"
    const val BOOKMARKS = "bookmarks"

    fun reader(sectionId: String) = "reader/$sectionId"
    fun segment(segmentId: String) = "segment/$segmentId"
    fun grade(gradeId: String) = "catalog/grade/$gradeId"
    fun chapter(gradeId: String, chapterId: String) = "catalog/chapter/$gradeId/$chapterId"
}

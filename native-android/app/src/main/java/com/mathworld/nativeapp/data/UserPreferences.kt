package com.mathworld.nativeapp.data

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.floatPreferencesKey
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.core.stringSetPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.dataStore: DataStore<Preferences> by preferencesDataStore("mathworld_prefs")

class UserPreferences(private val context: Context) {
    private object Keys {
        val LAST_READ = stringPreferencesKey("last_read")
        val BOOKMARKS = stringSetPreferencesKey("bookmarks")
        val DARK_MODE = booleanPreferencesKey("dark_mode")
    }

    val lastReadId: Flow<String?> = context.dataStore.data.map { it[Keys.LAST_READ] }

    val bookmarks: Flow<Set<String>> = context.dataStore.data.map { it[Keys.BOOKMARKS] ?: emptySet() }

    val darkMode: Flow<Boolean> = context.dataStore.data.map { it[Keys.DARK_MODE] ?: false }

    private fun progressKey(id: String) = floatPreferencesKey("progress_$id")

    fun progressFor(id: String): Flow<Float> =
        context.dataStore.data.map { it[progressKey(id)] ?: 0f }

    val allProgress: Flow<Map<String, Float>> = context.dataStore.data.map { prefs ->
        prefs.asMap()
            .mapNotNull { (key, value) ->
                val name = key.name
                if (!name.startsWith("progress_")) return@mapNotNull null
                val id = name.removePrefix("progress_")
                id to (value as? Float ?: 0f)
            }
            .toMap()
    }

    suspend fun setLastRead(id: String) {
        context.dataStore.edit { it[Keys.LAST_READ] = id }
    }

    suspend fun setProgress(id: String, percent: Float) {
        context.dataStore.edit { it[progressKey(id)] = percent.coerceIn(0f, 100f) }
    }

    suspend fun toggleBookmark(id: String) {
        context.dataStore.edit { prefs ->
            val current = prefs[Keys.BOOKMARKS]?.toMutableSet() ?: mutableSetOf()
            if (!current.add(id)) current.remove(id)
            prefs[Keys.BOOKMARKS] = current
        }
    }

    suspend fun setDarkMode(enabled: Boolean) {
        context.dataStore.edit { it[Keys.DARK_MODE] = enabled }
    }
}

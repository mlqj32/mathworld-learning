package com.mathworld.nativeapp.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.mathworld.nativeapp.ui.MathWorldViewModel
import com.mathworld.nativeapp.ui.theme.Navy

@Composable
fun SearchScreen(vm: MathWorldViewModel, onOpen: (String) -> Unit) {
    var query by remember { mutableStateOf("") }
    val results by vm.searchResults.collectAsState()
    val focusManager = LocalFocusManager.current
    var searching by remember { mutableStateOf(false) }

    LaunchedEffect(query) {
        searching = query.isNotBlank()
        vm.search(query)
    }

    LaunchedEffect(results, query) {
        if (query.isNotBlank()) searching = false
    }

    Column(Modifier.fillMaxSize().padding(horizontal = 16.dp, vertical = 12.dp)) {
        Text("搜索", fontWeight = FontWeight.Bold, fontSize = 24.sp, color = Navy)
        OutlinedTextField(
            value = query,
            onValueChange = { query = it },
            modifier = Modifier.fillMaxWidth().padding(vertical = 12.dp),
            placeholder = { Text("知识点、公式、章节…") },
            leadingIcon = { Icon(Icons.Default.Search, contentDescription = null, tint = Navy) },
            shape = RoundedCornerShape(16.dp),
            singleLine = true,
            keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
            keyboardActions = KeyboardActions(
                onSearch = {
                    focusManager.clearFocus()
                    vm.search(query)
                },
            ),
            colors = OutlinedTextFieldDefaults.colors(
                focusedBorderColor = Navy,
                cursorColor = Navy,
            ),
        )

        when {
            query.isBlank() -> {
                Text(
                    "输入关键词搜索全库 599 节",
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    fontSize = 14.sp,
                    modifier = Modifier.padding(top = 4.dp),
                )
            }
            searching -> {
                Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                    CircularProgressIndicator(color = Navy, strokeWidth = 2.dp)
                }
            }
            results.isEmpty() -> {
                Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                    Text("未找到匹配结果", color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
            }
            else -> {
                Text(
                    "找到 ${results.size} 条结果",
                    fontSize = 13.sp,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.padding(bottom = 8.dp),
                )
                LazyColumn(
                    verticalArrangement = Arrangement.spacedBy(8.dp),
                    contentPadding = PaddingValues(bottom = 80.dp),
                ) {
                    items(results, key = { it.id }) { hit ->
                        Card(
                            onClick = {
                                focusManager.clearFocus()
                                onOpen(hit.id)
                            },
                            shape = RoundedCornerShape(14.dp),
                            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                            elevation = CardDefaults.cardElevation(defaultElevation = 1.dp),
                        ) {
                            Column(Modifier.padding(14.dp)) {
                                Text(hit.title, fontWeight = FontWeight.Medium, fontSize = 15.sp)
                                Text(hit.subtitle, fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                                Text(
                                    hit.snippet,
                                    fontSize = 13.sp,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                                    modifier = Modifier.padding(top = 4.dp),
                                    maxLines = 2,
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun BookmarksScreen(vm: MathWorldViewModel, onOpen: (String) -> Unit) {
    val bookmarkIds by vm.bookmarks.collectAsState()
    val sections by vm.sections.collectAsState()
    val bookmarked = remember(bookmarkIds, sections) {
        sections.filter { it.id in bookmarkIds }
    }

    Column(Modifier.fillMaxSize().padding(16.dp)) {
        Text("书签", fontWeight = FontWeight.Bold, fontSize = 24.sp, color = Navy)
        if (bookmarked.isEmpty()) {
            Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                Text("暂无书签\n在阅读页点击书签图标添加", color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        } else {
            LazyColumn(
                verticalArrangement = Arrangement.spacedBy(8.dp),
                contentPadding = PaddingValues(top = 12.dp, bottom = 80.dp),
            ) {
                items(bookmarked, key = { it.id }) { s ->
                    Card(
                        onClick = { onOpen(s.id) },
                        shape = RoundedCornerShape(14.dp),
                        elevation = CardDefaults.cardElevation(defaultElevation = 1.dp),
                    ) {
                        Column(Modifier.padding(14.dp)) {
                            Text(s.title, fontWeight = FontWeight.Medium)
                            Text(
                                "${s.segmentTitle} · ${s.gradeTitle}",
                                fontSize = 12.sp,
                                color = MaterialTheme.colorScheme.onSurfaceVariant,
                            )
                        }
                    }
                }
            }
        }
    }
}

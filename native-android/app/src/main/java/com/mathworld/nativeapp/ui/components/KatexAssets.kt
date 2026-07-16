package com.mathworld.nativeapp.ui.components

import android.util.Base64

object KatexAssets {
    const val BASE_URL = "file:///android_asset/katex/"

    fun contentToBase64(text: String): String =
        Base64.encodeToString(text.toByteArray(Charsets.UTF_8), Base64.NO_WRAP)
}

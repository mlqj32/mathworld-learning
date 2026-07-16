package com.mathworld.nativeapp

import android.app.Application
import android.os.Build
import android.webkit.WebView

class MathWorldApplication : Application() {
    override fun onCreate() {
        super.onCreate()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WebView.setDataDirectorySuffix("mathworld")
        }
    }
}

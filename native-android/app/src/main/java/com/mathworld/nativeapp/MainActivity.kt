package com.mathworld.nativeapp

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.lifecycle.viewmodel.compose.viewModel
import com.mathworld.nativeapp.ui.MathWorldApp
import com.mathworld.nativeapp.ui.MathWorldViewModel

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            val vm: MathWorldViewModel = viewModel()
            MathWorldApp(vm)
        }
    }
}

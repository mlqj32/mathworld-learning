package com.mathworld.nativeapp.ui.components

import android.annotation.SuppressLint
import android.graphics.Color
import android.os.Handler
import android.os.Looper
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView

/**
 * 展示构建期 KaTeX 预渲染的静态 HTML（标准数学排版，WebView 不执行 JS，更稳定）。
 */
@SuppressLint("SetJavaScriptEnabled")
@Composable
fun KatexReaderWebView(
    bodyHtml: String,
    pageStyle: String,
    modifier: Modifier = Modifier,
    onSectionLink: (String) -> Unit = {},
    onRenderFailed: () -> Unit = {},
) {
    val document = remember(bodyHtml, pageStyle) { buildDocument(bodyHtml, pageStyle) }
    val loadKey = remember(document) { document.hashCode() }

    AndroidView(
        modifier = modifier,
        factory = { ctx ->
            WebView(ctx.applicationContext).apply {
                setBackgroundColor(Color.TRANSPARENT)
                overScrollMode = WebView.OVER_SCROLL_NEVER
                isVerticalScrollBarEnabled = true
                isHorizontalScrollBarEnabled = false
                settings.apply {
                    javaScriptEnabled = false
                    defaultTextEncodingName = "utf-8"
                    allowFileAccess = true
                    allowContentAccess = true
                    domStorageEnabled = false
                    textZoom = 100
                    cacheMode = WebSettings.LOAD_DEFAULT
                    @Suppress("DEPRECATION")
                    allowFileAccessFromFileURLs = true
                }
                webViewClient = object : WebViewClient() {
                    override fun onRenderProcessGone(view: WebView?, detail: RenderProcessGoneDetail?): Boolean {
                        Handler(Looper.getMainLooper()).post { onRenderFailed() }
                        view?.destroy()
                        return true
                    }

                    override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                        val url = request?.url?.toString() ?: return false
                        if (url.startsWith("section://")) {
                            onSectionLink(url.removePrefix("section://"))
                            return true
                        }
                        return false
                    }

                    @Deprecated("Deprecated in Java")
                    override fun shouldOverrideUrlLoading(view: WebView?, url: String?): Boolean {
                        if (url != null && url.startsWith("section://")) {
                            onSectionLink(url.removePrefix("section://"))
                            return true
                        }
                        return false
                    }
                }
                tag = loadKey
                loadDataWithBaseURL(KatexAssets.BASE_URL, document, "text/html", "UTF-8", null)
            }
        },
        update = { webView ->
            if (webView.tag != loadKey) {
                webView.tag = loadKey
                webView.loadDataWithBaseURL(KatexAssets.BASE_URL, document, "text/html", "UTF-8", null)
            }
        },
        onRelease = { webView ->
            webView.stopLoading()
            webView.destroy()
        },
    )
}

private fun buildDocument(body: String, pageStyle: String): String = """
    <!DOCTYPE html>
    <html>
    <head>
    <meta charset="utf-8"/>
    <meta name="viewport" content="width=device-width, initial-scale=1"/>
    <link rel="stylesheet" href="katex.min.css"/>
    <style>
      * { box-sizing: border-box; }
      html, body { margin: 0; padding: 0 0 24px 0; background: transparent; -webkit-text-size-adjust: 100%; }
      body { font-family: sans-serif; font-size: 15px; line-height: 1.6; }
      .katex { font-size: 1.05em; }
      .katex-display { margin: 0.35em 0; overflow-x: auto; }
      .math-inline--inline { display: inline; }
      $pageStyle
    </style>
    </head>
    <body>
    $body
    </body>
    </html>
""".trimIndent()

package com.mathworld.nativeapp.ui.components

/** 阅读页 WebView 主题 CSS（正文 HTML 在构建期由 KaTeX 预渲染） */
object ReaderThemeStyle {
    fun build(
        textColor: String,
        mutedColor: String,
        primaryColor: String,
        cardBg: String,
        formulaBg: String,
        warningBg: String,
        warningBorder: String,
    ): String = """
        body { color: $textColor; }
        .badges { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
        .badge {
          font-size: 11px; color: $primaryColor;
          background: ${primaryColor}14;
          padding: 4px 10px; border-radius: 20px;
        }
        .card {
          background: $cardBg;
          border-radius: 16px;
          padding: 16px;
          margin-bottom: 12px;
        }
        .formula-card {
          background: $formulaBg;
          border-radius: 12px;
          padding: 16px 12px;
          margin-bottom: 12px;
          text-align: center;
          overflow-x: auto;
          overflow-y: hidden;
          overscroll-behavior: none;
          touch-action: pan-x;
        }
        .formula-card .math-display,
        .formula-card .katex-display {
          overflow-x: auto;
          overflow-y: hidden;
          overscroll-behavior: none;
        }
        .section-title {
          font-weight: 700; font-size: 17px;
          color: $primaryColor;
          margin: 8px 0 12px;
        }
        .concept-title { font-weight: 700; font-size: 16px; color: $primaryColor; margin-bottom: 8px; }
        .label { font-size: 12px; font-weight: 600; color: $mutedColor; margin-bottom: 4px; }
        .label-block { margin: 6px 0; }
        .row-item { display: flex; gap: 8px; align-items: flex-start; }
        .flex1 { flex: 1; min-width: 0; overflow-x: auto; }
        .bullet { color: $primaryColor; font-weight: 700; line-height: 1.6; }
        .warn-x { color: #DC2626; font-weight: 700; line-height: 1.6; }
        .warn-card { background: $warningBg; border: 1px solid $warningBorder; }
        .pad-top { margin-top: 6px; }
        .muted { color: $mutedColor; font-size: 14px; }
        .link-card {
          display: block; padding: 12px; margin-bottom: 8px;
          background: $cardBg; border-radius: 10px;
          color: $textColor; text-decoration: none;
          font-size: 14px;
        }
    """.trimIndent()
}

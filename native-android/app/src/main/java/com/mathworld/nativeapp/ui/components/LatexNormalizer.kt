package com.mathworld.nativeapp.ui.components

/**
 * LaTeX 预处理：WebView 可用时供 KaTeX 使用；默认走 toReadableMixed 纯文本渲染（不闪退）
 */
object LatexNormalizer {
    private val GREEK = mapOf(
        "\\alpha" to "α", "\\beta" to "β", "\\gamma" to "γ", "\\delta" to "δ",
        "\\Delta" to "Δ", "\\epsilon" to "ε", "\\varepsilon" to "ε",
        "\\theta" to "θ", "\\lambda" to "λ", "\\mu" to "μ", "\\pi" to "π",
        "\\sigma" to "σ", "\\phi" to "φ", "\\varphi" to "φ", "\\omega" to "ω",
        "\\rho" to "ρ", "\\chi" to "χ", "\\eta" to "η", "\\nu" to "ν",
        "\\xi" to "ξ", "\\tau" to "τ", "\\Sigma" to "Σ", "\\Pi" to "Π",
        "\\Omega" to "Ω", "\\Gamma" to "Γ", "\\Lambda" to "Λ", "\\Phi" to "Φ",
    )

    private val SYMBOLS = mapOf(
        "\\leq" to "≤", "\\geq" to "≥", "\\neq" to "≠", "\\approx" to "≈",
        "\\equiv" to "≡", "\\sim" to "∼", "\\propto" to "∝",
        "\\in" to "∈", "\\notin" to "∉", "\\subset" to "⊂", "\\subseteq" to "⊆",
        "\\supset" to "⊃", "\\supseteq" to "⊇", "\\cup" to "∪", "\\cap" to "∩",
        "\\emptyset" to "∅", "\\varnothing" to "∅",
        "\\infty" to "∞", "\\partial" to "∂", "\\nabla" to "∇",
        "\\cdot" to "·", "\\times" to "×", "\\div" to "÷", "\\pm" to "±",
        "\\mp" to "∓", "\\ldots" to "…", "\\cdots" to "⋯", "\\dots" to "…",
        "\\to" to "→", "\\rightarrow" to "→", "\\leftarrow" to "←",
        "\\Rightarrow" to "⇒", "\\Leftarrow" to "⇐", "\\Leftrightarrow" to "⇔",
        "\\iff" to "⇔", "\\mid" to "|", "\\vert" to "|",
        "\\sum" to "Σ", "\\prod" to "Π", "\\int" to "∫",
        "\\forall" to "∀", "\\exists" to "∃",
        "\\neg" to "¬", "\\land" to "∧", "\\lor" to "∨",
        "\\quad" to "  ", "\\qquad" to "    ",
        "\\displaystyle" to "",
    )

    private val MATHBB = mapOf(
        "\\mathbb{N}" to "ℕ", "\\mathbb{Z}" to "ℤ", "\\mathbb{Q}" to "ℚ",
        "\\mathbb{R}" to "ℝ", "\\mathbb{C}" to "ℂ",
    )

    /** 与 Web 端 wrapLatex 一致：无 $ 包裹时补上行内定界符 */
    fun wrapLatex(text: String): String {
        val t = text.trim()
        if (t.isEmpty()) return t
        if (t.startsWith("$$") && t.endsWith("$$")) return t
        if (t.startsWith("$") && t.endsWith("$") && t.indexOf('$', 1) == t.length - 1) return t
        if (t.contains('$')) return t
        return "$" + t + "$"
    }

    fun needsKatex(text: String): Boolean {
        if (text.contains('$')) return true
        return Regex("\\\\(frac|dfrac|tfrac|sqrt|sum|int|chi|text|begin|left|right|leq|geq|neq|alpha|beta|gamma|Delta|Sigma|cdot|times|pm|rightarrow|Rightarrow|infty|partial|nabla|hat|bar|vec|overline|underline|displaystyle|operatorname|mathrm|boldsymbol|mathbf)").containsMatchIn(text)
    }

    fun prepareForKatex(input: String, displayMode: Boolean): String {
        val fixed = fixSplitDelimiters(input)
        if (displayMode) {
            return normalizeForKatex(
                fixed.trim()
                    .removeSurrounding("$$")
                    .removeSurrounding("$"),
            )
        }
        return escapeHtmlOutsideMath(fixed)
    }

    fun fixSplitDelimiters(input: String): String {
        var s = input
        s = Regex("""\\{\$([^$]+)\$\}""").replace(s) { m ->
            "$\\{${m.groupValues[1]}\\}$"
        }
        s = Regex("""\\{([^{}$]{1,120})\\}""").replace(s) { m ->
            "$\\{${m.groupValues[1]}\\}$"
        }
        s = Regex("""\|(\$[^$]+\$)\|""").replace(s) { m ->
            val inner = m.groupValues[1].removePrefix("$").removeSuffix("$")
            "$|$inner|$"
        }
        return s
    }

    private fun normalizeForKatex(raw: String): String {
        var s = raw.trim()
        if (s.isEmpty()) return s
        s = s.replace("\\dfrac", "\\frac")
        s = s.replace("\\tfrac", "\\frac")
        return s
    }

    private fun escapeHtml(s: String): String =
        s.replace("&", "&amp;")
            .replace("<", "&lt;")
            .replace(">", "&gt;")
            .replace("\n", "<br/>")

    private fun escapeHtmlOutsideMath(input: String): String {
        val sb = StringBuilder()
        var i = 0
        while (i < input.length) {
            if (input[i] == '$' && i + 1 < input.length && input[i + 1] == '$') {
                val end = input.indexOf("$$", i + 2)
                if (end == -1) {
                    sb.append(escapeHtml(input.substring(i)))
                    break
                }
                sb.append("$$")
                sb.append(normalizeForKatex(input.substring(i + 2, end)))
                sb.append("$$")
                i = end + 2
            } else if (input[i] == '$') {
                val end = input.indexOf('$', i + 1)
                if (end == -1) {
                    sb.append(escapeHtml(input.substring(i)))
                    break
                }
                sb.append('$')
                sb.append(normalizeForKatex(input.substring(i + 1, end)))
                sb.append('$')
                i = end + 1
            } else {
                val next = input.indexOf('$', i)
                val textPart = if (next == -1) input.substring(i) else input.substring(i, next)
                sb.append(escapeHtml(textPart))
                i = if (next == -1) input.length else next
            }
        }
        return sb.toString()
    }

    /** 混合文本转可读 Unicode（纯 Compose 默认渲染路径） */
    fun toReadableMixed(input: String): String {
        val fixed = fixSplitDelimiters(input)
        if (!fixed.contains('$')) return stripRawLatex(fixed)
        val sb = StringBuilder()
        var i = 0
        while (i < fixed.length) {
            if (i + 1 < fixed.length && fixed[i] == '$' && fixed[i + 1] == '$') {
                val end = fixed.indexOf("$$", i + 2)
                if (end == -1) {
                    sb.append(fixed.substring(i))
                    break
                }
                sb.append(toReadable(fixed.substring(i + 2, end)))
                i = end + 2
                continue
            }
            if (fixed[i] == '$') {
                val end = fixed.indexOf('$', i + 1)
                if (end == -1) {
                    sb.append(fixed.substring(i))
                    break
                }
                sb.append(toReadable(fixed.substring(i + 1, end)))
                i = end + 1
                continue
            }
            val next = fixed.indexOf('$', i)
            val textPart = if (next == -1) fixed.substring(i) else fixed.substring(i, next)
            sb.append(textPart)
            i = if (next == -1) fixed.length else next
        }
        return sb.toString()
    }

    fun toReadable(raw: String): String {
        var s = normalizeForKatex(raw)
        s = s.replace("\\dfrac", "\\frac").replace("\\tfrac", "\\frac")
        s = replaceFracs(s)
        s = Regex("""\\sqrt\{([^}]*)\}""").replace(s) { "√(${toReadable(it.groupValues[1])})" }
        s = Regex("""\\text\{([^}]*)\}""").replace(s) { it.groupValues[1] }
        s = Regex("""\\mathrm\{([^}]*)\}""").replace(s) { it.groupValues[1] }
        s = Regex("""\\mathbf\{([^}]*)\}""").replace(s) { it.groupValues[1] }
        s = Regex("""\\operatorname\{([^}]*)\}""").replace(s) { it.groupValues[1] }
        MATHBB.forEach { (k, v) -> s = s.replace(k, v) }
        GREEK.forEach { (k, v) -> s = s.replace(k, v) }
        SYMBOLS.forEach { (k, v) -> s = s.replace(k, v) }
        s = s.replace("\\left", "").replace("\\right", "")
        s = Regex("""_\{([^}]*)\}""").replace(s) { subscript(it.groupValues[1]) }
        s = Regex("""\^\{([^}]*)\}""").replace(s) { superscript(it.groupValues[1]) }
        s = Regex("""_([0-9a-zA-Z])""").replace(s) { subscript(it.groupValues[1]) }
        s = Regex("""\^([0-9a-zA-Z])""").replace(s) { superscript(it.groupValues[1]) }
        s = s.replace("\\{", "{").replace("\\}", "}")
        s = Regex("""\\[a-zA-Z]+\*?""").replace(s, "")
        s = s.replace(Regex("\\s+"), " ")
        return s.trim()
    }

    private fun stripRawLatex(text: String): String {
        if (!text.contains('\\')) return text
        return toReadable(text)
    }

    private fun replaceFracs(input: String): String {
        var s = input
        var guard = 0
        while (guard++ < 32) {
            val m = Regex("""\\frac\{([^{}]*)\}\{([^{}]*)\}""").find(s) ?: break
            val num = toReadable(m.groupValues[1])
            val den = toReadable(m.groupValues[2])
            s = s.replaceRange(m.range, "($num)/($den)")
        }
        return s
    }

    private fun superscript(v: String): String {
        val map = mapOf(
            "0" to "⁰", "1" to "¹", "2" to "²", "3" to "³", "4" to "⁴",
            "5" to "⁵", "6" to "⁶", "7" to "⁷", "8" to "⁸", "9" to "⁹",
            "+" to "⁺", "-" to "⁻", "n" to "ⁿ", "*" to "*",
        )
        return v.map { map[it.toString()] ?: it }.joinToString("")
    }

    private fun subscript(v: String): String {
        val map = mapOf(
            "0" to "₀", "1" to "₁", "2" to "₂", "3" to "₃", "4" to "₄",
            "5" to "₅", "6" to "₆", "7" to "₇", "8" to "₈", "9" to "₉",
            "i" to "ᵢ", "j" to "ⱼ", "n" to "ₙ", "k" to "ₖ",
        )
        return v.map { map[it.toString()] ?: it }.joinToString("")
    }
}

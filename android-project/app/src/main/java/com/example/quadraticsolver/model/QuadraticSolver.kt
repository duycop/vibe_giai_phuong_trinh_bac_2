package com.example.quadraticsolver.model

import kotlin.math.abs
import kotlin.math.sqrt

sealed interface SolutionState {
    data class TwoRealRoots(
        val delta: Double,
        val x1: Double,
        val x2: Double,
        val vertexX: Double,
        val vertexY: Double,
        val steps: List<String>
    ) : SolutionState

    data class DoubleRoot(
        val delta: Double,
        val x: Double,
        val vertexX: Double,
        val vertexY: Double,
        val steps: List<String>
    ) : SolutionState

    data class ComplexRoots(
        val delta: Double,
        val realPart: Double,
        val imagPart: Double,
        val vertexX: Double,
        val vertexY: Double,
        val steps: List<String>
    ) : SolutionState

    data class LinearEquation(
        val root: Double?,
        val infiniteSolutions: Boolean,
        val steps: List<String>
    ) : SolutionState
}

object QuadraticSolver {

    private const val EPSILON = 1e-9

    fun solve(a: Double, b: Double, c: Double): SolutionState {
        if (abs(a) < EPSILON) {
            return solveLinear(b, c)
        }

        val delta = b * b - 4.0 * a * c
        val vertexX = -b / (2.0 * a)
        val vertexY = a * vertexX * vertexX + b * vertexX + c

        val eqString = formatEquation(a, b, c)
        val commonSteps = mutableListOf(
            "Phương trình có dạng: $eqString",
            "Hệ số: a = ${fmt(a)}, b = ${fmt(b)}, c = ${fmt(c)}",
            "Tính biệt thức Δ = b² - 4ac = (${fmt(b)})² - 4·(${fmt(a)})·(${fmt(c)}) = ${fmt(delta)}",
            "Đỉnh Parabol I(${fmt(vertexX)}, ${fmt(vertexY)}) · Trục đối xứng x = ${fmt(vertexX)}"
        )

        return when {
            delta > EPSILON -> {
                val sqrtDelta = sqrt(delta)
                val x1 = (-b - sqrtDelta) / (2.0 * a)
                val x2 = (-b + sqrtDelta) / (2.0 * a)
                val sorted = listOf(x1, x2).sorted()
                commonSteps.add("Vì Δ > 0, phương trình có 2 nghiệm thực phân biệt:")
                commonSteps.add("x₁ = (-b - √Δ) / (2a) = ${fmt(sorted[0])}")
                commonSteps.add("x₂ = (-b + √Δ) / (2a) = ${fmt(sorted[1])}")
                SolutionState.TwoRealRoots(
                    delta = delta,
                    x1 = sorted[0],
                    x2 = sorted[1],
                    vertexX = vertexX,
                    vertexY = vertexY,
                    steps = commonSteps
                )
            }
            abs(delta) <= EPSILON -> {
                val x = -b / (2.0 * a)
                commonSteps.add("Vì Δ = 0, phương trình có nghiệm kép:")
                commonSteps.add("x₁ = x₂ = -b / (2a) = ${fmt(x)}")
                SolutionState.DoubleRoot(
                    delta = 0.0,
                    x = x,
                    vertexX = vertexX,
                    vertexY = vertexY,
                    steps = commonSteps
                )
            }
            else -> {
                val realPart = -b / (2.0 * a)
                val imagPart = sqrt(-delta) / abs(2.0 * a)
                commonSteps.add("Vì Δ < 0, phương trình vô nghiệm thực (có 2 nghiệm phức liên hợp):")
                commonSteps.add("x₁ = ${fmt(realPart)} - ${fmt(imagPart)}i")
                commonSteps.add("x₂ = ${fmt(realPart)} + ${fmt(imagPart)}i")
                SolutionState.ComplexRoots(
                    delta = delta,
                    realPart = realPart,
                    imagPart = imagPart,
                    vertexX = vertexX,
                    vertexY = vertexY,
                    steps = commonSteps
                )
            }
        }
    }

    private fun solveLinear(b: Double, c: Double): SolutionState {
        return when {
            abs(b) < EPSILON && abs(c) < EPSILON -> SolutionState.LinearEquation(
                root = null,
                infiniteSolutions = true,
                steps = listOf(
                    "Vì a = 0, b = 0, c = 0 nên 0x = 0.",
                    "Phương trình có vô số nghiệm với mọi x ∈ ℝ."
                )
            )
            abs(b) < EPSILON -> SolutionState.LinearEquation(
                root = null,
                infiniteSolutions = false,
                steps = listOf(
                    "Vì a = 0, b = 0 và c = ${fmt(c)} ≠ 0 nên 0x + ${fmt(c)} = 0.",
                    "Phương trình vô nghiệm."
                )
            )
            else -> {
                val root = -c / b
                SolutionState.LinearEquation(
                    root = root,
                    infiniteSolutions = false,
                    steps = listOf(
                        "Vì a = 0, phương trình suy biến thành bậc nhất: ${fmt(b)}x + ${fmt(c)} = 0",
                        "Nghiệm duy nhất: x = -c / b = ${fmt(root)}"
                    )
                )
            }
        }
    }

    fun formatEquation(a: Double, b: Double, c: Double): String {
        val parts = mutableListOf<String>()
        if (abs(a) >= EPSILON) {
            parts.add("${fmtCoeff(a, isFirst = true)}x²")
        }
        if (abs(b) >= EPSILON) {
            parts.add("${fmtCoeff(b, isFirst = parts.isEmpty())}x")
        }
        if (abs(c) >= EPSILON || parts.isEmpty()) {
            parts.add(fmtConst(c, isFirst = parts.isEmpty()))
        }
        return parts.joinToString(" ") + " = 0"
    }

    private fun fmtCoeff(value: Double, isFirst: Boolean): String {
        val sign = if (value < 0) {
            if (isFirst) "-" else "- "
        } else {
            if (isFirst) "" else "+ "
        }
        val mag = abs(value)
        val num = if (abs(mag - 1.0) < EPSILON) "" else fmt(mag)
        return "$sign$num"
    }

    private fun fmtConst(value: Double, isFirst: Boolean): String {
        val sign = if (value < 0) {
            if (isFirst) "-" else "- "
        } else {
            if (isFirst) "" else "+ "
        }
        return "$sign${fmt(abs(value))}"
    }

    fun fmt(value: Double): String {
        val cleaned = if (abs(value) < EPSILON) 0.0 else value
        val rounded = kotlin.math.round(cleaned * 1000.0) / 1000.0
        return if (abs(rounded - rounded.toLong()) < 1e-6) {
            rounded.toLong().toString()
        } else {
            String.format(java.util.Locale.US, "%.3f", rounded).trimEnd('0').trimEnd('.')
        }
    }
}

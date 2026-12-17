package com.example.quadraticsolver.model

import kotlin.math.abs
import kotlin.math.sqrt

sealed interface SolutionState {
    data class TwoRealRoots(
        val a: Double,
        val b: Double,
        val c: Double,
        val delta: Double,
        val x1: Double,
        val x2: Double,
        val vertexX: Double,
        val vertexY: Double
    ) : SolutionState

    data class DoubleRoot(
        val a: Double,
        val b: Double,
        val c: Double,
        val delta: Double,
        val x: Double,
        val vertexX: Double,
        val vertexY: Double
    ) : SolutionState

    data class ComplexRoots(
        val a: Double,
        val b: Double,
        val c: Double,
        val delta: Double,
        val realPart: Double,
        val imagPart: Double,
        val vertexX: Double,
        val vertexY: Double
    ) : SolutionState

    data class LinearEquation(
        val b: Double,
        val c: Double,
        val root: Double?,
        val infiniteSolutions: Boolean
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

        return when {
            delta > EPSILON -> {
                val sqrtDelta = sqrt(delta)
                val x1 = (-b - sqrtDelta) / (2.0 * a)
                val x2 = (-b + sqrtDelta) / (2.0 * a)
                val sorted = listOf(x1, x2).sorted()
                SolutionState.TwoRealRoots(
                    a = a,
                    b = b,
                    c = c,
                    delta = delta,
                    x1 = sorted[0],
                    x2 = sorted[1],
                    vertexX = vertexX,
                    vertexY = vertexY
                )
            }
            abs(delta) <= EPSILON -> {
                val x = -b / (2.0 * a)
                SolutionState.DoubleRoot(
                    a = a,
                    b = b,
                    c = c,
                    delta = 0.0,
                    x = x,
                    vertexX = vertexX,
                    vertexY = vertexY
                )
            }
            else -> {
                val realPart = -b / (2.0 * a)
                val imagPart = sqrt(-delta) / abs(2.0 * a)
                SolutionState.ComplexRoots(
                    a = a,
                    b = b,
                    c = c,
                    delta = delta,
                    realPart = realPart,
                    imagPart = imagPart,
                    vertexX = vertexX,
                    vertexY = vertexY
                )
            }
        }
    }

    private fun solveLinear(b: Double, c: Double): SolutionState {
        return when {
            abs(b) < EPSILON && abs(c) < EPSILON -> SolutionState.LinearEquation(
                b = b,
                c = c,
                root = null,
                infiniteSolutions = true
            )
            abs(b) < EPSILON -> SolutionState.LinearEquation(
                b = b,
                c = c,
                root = null,
                infiniteSolutions = false
            )
            else -> SolutionState.LinearEquation(
                b = b,
                c = c,
                root = -c / b,
                infiniteSolutions = false
            )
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

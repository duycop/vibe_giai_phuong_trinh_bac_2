package com.example.quadraticsolver.ui.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.drawText
import androidx.compose.ui.text.rememberTextMeasurer
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.quadraticsolver.R
import com.example.quadraticsolver.model.QuadraticSolver
import com.example.quadraticsolver.model.SolutionState
import kotlin.math.abs
import kotlin.math.ceil
import kotlin.math.max

@Composable
fun ParabolaCanvas(
    a: Double,
    b: Double,
    c: Double,
    solution: SolutionState,
    modifier: Modifier = Modifier
) {
    val primaryColor = MaterialTheme.colorScheme.primary
    val tertiaryColor = MaterialTheme.colorScheme.tertiary
    val onSurface = MaterialTheme.colorScheme.onSurface
    val gridColor = MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.55f)
    val axisColor = MaterialTheme.colorScheme.onSurfaceVariant
    val vertexColor = Color(0xFFD97706)
    val rootColor = Color(0xFF059669)
    val vertexSymbol = stringResource(R.string.vertex_symbol)
    val textMeasurer = rememberTextMeasurer()

    Canvas(
        modifier = modifier
            .fillMaxWidth()
            .height(240.dp)
    ) {
        val w = size.width
        val h = size.height

        // Calculate symmetric coordinate window centered around vertex or origin
        val centerX = when (solution) {
            is SolutionState.TwoRealRoots -> solution.vertexX
            is SolutionState.DoubleRoot -> solution.vertexX
            is SolutionState.ComplexRoots -> solution.vertexX
            is SolutionState.LinearEquation -> solution.root ?: 0.0
        }
        val span = when (solution) {
            is SolutionState.TwoRealRoots -> max(6.0, ceil(abs(solution.x2 - solution.x1) * 1.4))
            else -> 8.0
        }
        val halfRange = (span / 2.0).coerceIn(4.0, 20.0)
        val xMin = centerX - halfRange
        val xMax = centerX + halfRange

        val centerY = when (solution) {
            is SolutionState.TwoRealRoots -> solution.vertexY * 0.5
            is SolutionState.DoubleRoot -> 0.0
            is SolutionState.ComplexRoots -> solution.vertexY * 0.6
            is SolutionState.LinearEquation -> 0.0
        }
        val yMin = centerY - halfRange
        val yMax = centerY + halfRange

        fun toScreenX(x: Double): Float = ((x - xMin) / (xMax - xMin) * w).toFloat()
        fun toScreenY(y: Double): Float = (h - (y - yMin) / (yMax - yMin) * h).toFloat()

        // Grid lines
        val step = if (halfRange > 10) 2 else 1
        val startX = kotlin.math.floor(xMin).toInt()
        val endX = kotlin.math.ceil(xMax).toInt()
        for (gx in startX..endX step step) {
            val sx = toScreenX(gx.toDouble())
            drawLine(gridColor, Offset(sx, 0f), Offset(sx, h), strokeWidth = 1f)
        }
        val startY = kotlin.math.floor(yMin).toInt()
        val endY = kotlin.math.ceil(yMax).toInt()
        for (gy in startY..endY step step) {
            val sy = toScreenY(gy.toDouble())
            drawLine(gridColor, Offset(0f, sy), Offset(w, sy), strokeWidth = 1f)
        }

        // X and Y Axes
        val originX = toScreenX(0.0)
        val originY = toScreenY(0.0)
        if (originY in 0f..h) {
            drawLine(axisColor, Offset(0f, originY), Offset(w, originY), strokeWidth = 2.2f)
        }
        if (originX in 0f..w) {
            drawLine(axisColor, Offset(originX, 0f), Offset(originX, h), strokeWidth = 2.2f)
        }

        // Axis of symmetry for quadratic equations
        if (abs(a) > 1e-9) {
            val vx = -b / (2.0 * a)
            val svx = toScreenX(vx)
            if (svx in 0f..w) {
                drawLine(
                    color = tertiaryColor.copy(alpha = 0.65f),
                    start = Offset(svx, 0f),
                    end = Offset(svx, h),
                    strokeWidth = 2f,
                    pathEffect = PathEffect.dashPathEffect(floatArrayOf(10f, 8f), 0f)
                )
            }
        }

        // Function Curve y = ax^2 + bx + c
        val path = Path()
        val samples = 180
        var started = false
        for (i in 0..samples) {
            val x = xMin + (xMax - xMin) * i / samples
            val y = a * x * x + b * x + c
            val sx = toScreenX(x)
            val sy = toScreenY(y)
            if (sy in -h..2f * h) {
                if (!started) {
                    path.moveTo(sx, sy)
                    started = true
                } else {
                    path.lineTo(sx, sy)
                }
            } else {
                started = false
            }
        }
        drawPath(
            path = path,
            color = primaryColor,
            style = Stroke(width = 5f, cap = StrokeCap.Round)
        )

        // Highlight Vertex
        if (abs(a) > 1e-9) {
            val vx = -b / (2.0 * a)
            val vy = a * vx * vx + b * vx + c
            val svx = toScreenX(vx)
            val svy = toScreenY(vy)
            if (svx in 0f..w && svy in 0f..h) {
                drawCircle(vertexColor, radius = 9f, center = Offset(svx, svy))
                drawCircle(Color.White, radius = 4f, center = Offset(svx, svy))
                val label = "$vertexSymbol(${QuadraticSolver.fmt(vx)}, ${QuadraticSolver.fmt(vy)})"
                val measured = textMeasurer.measure(
                    text = label,
                    style = TextStyle(fontSize = 11.sp, color = onSurface)
                )
                drawText(
                    textLayoutResult = measured,
                    topLeft = Offset(
                        (svx + 12f).coerceAtMost(w - measured.size.width - 8f),
                        (svy - measured.size.height - 6f).coerceAtLeast(8f)
                    )
                )
            }
        }

        // Highlight Real Roots
        val rootPoints = when (solution) {
            is SolutionState.TwoRealRoots -> listOf(solution.x1, solution.x2)
            is SolutionState.DoubleRoot -> listOf(solution.x)
            is SolutionState.LinearEquation -> listOfNotNull(solution.root)
            is SolutionState.ComplexRoots -> emptyList()
        }
        rootPoints.forEachIndexed { index, rx ->
            val sx = toScreenX(rx)
            val sy = toScreenY(0.0)
            if (sx in 0f..w && sy in 0f..h) {
                drawCircle(rootColor, radius = 10f, center = Offset(sx, sy))
                drawCircle(Color.White, radius = 4.5f, center = Offset(sx, sy))
                val label = if (rootPoints.size == 1) {
                    "x = ${QuadraticSolver.fmt(rx)}"
                } else {
                    "x${index + 1} = ${QuadraticSolver.fmt(rx)}"
                }
                val measured = textMeasurer.measure(
                    text = label,
                    style = TextStyle(fontSize = 11.sp, color = rootColor)
                )
                drawText(
                    textLayoutResult = measured,
                    topLeft = Offset(
                        (sx - measured.size.width / 2f).coerceIn(8f, w - measured.size.width - 8f),
                        (sy + 14f).coerceAtMost(h - measured.size.height - 6f)
                    )
                )
            }
        }
    }
}

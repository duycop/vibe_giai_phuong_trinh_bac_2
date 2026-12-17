package com.example.quadraticsolver.ui.screens

import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ElevatedCard
import androidx.compose.material3.FilterChip
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedCard
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Slider
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import com.example.quadraticsolver.model.QuadraticSolver
import com.example.quadraticsolver.model.SolutionState
import com.example.quadraticsolver.ui.components.ParabolaCanvas

@Composable
fun SolverScreen(modifier: Modifier = Modifier) {
    var aText by rememberSaveable { mutableStateOf("1") }
    var bText by rememberSaveable { mutableStateOf("-3") }
    var cText by rememberSaveable { mutableStateOf("-4") }

    val a = aText.toDoubleOrNull() ?: 0.0
    val b = bText.toDoubleOrNull() ?: 0.0
    val c = cText.toDoubleOrNull() ?: 0.0
    val solution = QuadraticSolver.solve(a, b, c)

    Column(
        modifier = modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        // Preset Chips
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            PresetChip("2 nghiệm (Δ > 0)", selected = a == 1.0 && b == -3.0 && c == -4.0) {
                aText = "1"; bText = "-3"; cText = "-4"
            }
            PresetChip("Nghiệm kép (Δ = 0)", selected = a == 1.0 && b == -4.0 && c == 4.0) {
                aText = "1"; bText = "-4"; cText = "4"
            }
            PresetChip("Vô nghiệm thực (Δ < 0)", selected = a == 1.0 && b == 2.0 && c == 5.0) {
                aText = "1"; bText = "2"; cText = "5"
            }
            PresetChip("Suy biến (a = 0)", selected = a == 0.0 && b == 2.0 && c == -6.0) {
                aText = "0"; bText = "2"; cText = "-6"
            }
        }

        // Coefficient Inputs
        OutlinedCard(modifier = Modifier.fillMaxWidth()) {
            Column(
                modifier = Modifier.padding(16.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = QuadraticSolver.formatEquation(a, b, c),
                        style = MaterialTheme.typography.titleMedium.copy(
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Bold
                        ),
                        color = MaterialTheme.colorScheme.primary
                    )
                    IconButton(onClick = { aText = "1"; bText = "-3"; cText = "-4" }) {
                        Icon(Icons.Rounded.Refresh, contentDescription = "Đặt lại mặc định")
                    }
                }

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    CoeffField("Hệ số a", aText, { aText = it }, Modifier.weight(1f))
                    CoeffField("Hệ số b", bText, { bText = it }, Modifier.weight(1f))
                    CoeffField("Hệ số c", cText, { cText = it }, Modifier.weight(1f))
                }

                Text(
                    text = "Điều chỉnh nhanh hệ số a: ${QuadraticSolver.fmt(a)}",
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Slider(
                    value = a.toFloat().coerceIn(-5f, 5f),
                    onValueChange = { aText = QuadraticSolver.fmt((kotlin.math.round(it * 2f) / 2f).toDouble()) },
                    valueRange = -5f..5f
                )
            }
        }

        // Visual Parabola Graph
        ElevatedCard(modifier = Modifier.fillMaxWidth()) {
            Column(
                modifier = Modifier.padding(16.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Text(
                    text = "Đồ thị trực quan y = ax² + bx + c",
                    style = MaterialTheme.typography.titleMedium
                )
                ParabolaCanvas(a = a, b = b, c = c, solution = solution)
                Text(
                    text = "Chấm xanh lá: nghiệm cắt Ox · Chấm cam: đỉnh Parabol · Đường nét đứt: trục đối xứng",
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }

        // Solution Summary Card
        val resultContainer = when (solution) {
            is SolutionState.TwoRealRoots -> MaterialTheme.colorScheme.tertiaryContainer
            is SolutionState.DoubleRoot -> MaterialTheme.colorScheme.secondaryContainer
            is SolutionState.ComplexRoots -> MaterialTheme.colorScheme.errorContainer
            is SolutionState.LinearEquation -> MaterialTheme.colorScheme.primaryContainer
        }
        val resultContent = when (solution) {
            is SolutionState.TwoRealRoots -> MaterialTheme.colorScheme.onTertiaryContainer
            is SolutionState.DoubleRoot -> MaterialTheme.colorScheme.onSecondaryContainer
            is SolutionState.ComplexRoots -> MaterialTheme.colorScheme.onErrorContainer
            is SolutionState.LinearEquation -> MaterialTheme.colorScheme.onPrimaryContainer
        }

        ElevatedCard(
            colors = CardDefaults.elevatedCardColors(containerColor = resultContainer),
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(
                modifier = Modifier.padding(16.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                when (solution) {
                    is SolutionState.TwoRealRoots -> {
                        Text("Hai nghiệm thực phân biệt", style = MaterialTheme.typography.titleMedium, color = resultContent)
                        Text(
                            text = "x₁ = ${QuadraticSolver.fmt(solution.x1)}   |   x₂ = ${QuadraticSolver.fmt(solution.x2)}",
                            style = MaterialTheme.typography.headlineSmall.copy(fontFamily = FontFamily.Monospace),
                            color = resultContent
                        )
                        Text("Δ = ${QuadraticSolver.fmt(solution.delta)}", style = MaterialTheme.typography.bodyMedium, color = resultContent)
                    }
                    is SolutionState.DoubleRoot -> {
                        Text("Nghiệm kép duy nhất", style = MaterialTheme.typography.titleMedium, color = resultContent)
                        Text(
                            text = "x₁ = x₂ = ${QuadraticSolver.fmt(solution.x)}",
                            style = MaterialTheme.typography.headlineSmall.copy(fontFamily = FontFamily.Monospace),
                            color = resultContent
                        )
                        Text("Δ = 0", style = MaterialTheme.typography.bodyMedium, color = resultContent)
                    }
                    is SolutionState.ComplexRoots -> {
                        Text("Vô nghiệm thực (Nghiệm phức)", style = MaterialTheme.typography.titleMedium, color = resultContent)
                        Text(
                            text = "x₁,₂ = ${QuadraticSolver.fmt(solution.realPart)} ± ${QuadraticSolver.fmt(solution.imagPart)}i",
                            style = MaterialTheme.typography.titleMedium.copy(fontFamily = FontFamily.Monospace),
                            color = resultContent
                        )
                        Text("Δ = ${QuadraticSolver.fmt(solution.delta)} < 0", style = MaterialTheme.typography.bodyMedium, color = resultContent)
                    }
                    is SolutionState.LinearEquation -> {
                        Text("Phương trình bậc nhất (a = 0)", style = MaterialTheme.typography.titleMedium, color = resultContent)
                        val text = when {
                            solution.infiniteSolutions -> "Vô số nghiệm"
                            solution.root != null -> "x = ${QuadraticSolver.fmt(solution.root)}"
                            else -> "Vô nghiệm"
                        }
                        Text(
                            text = text,
                            style = MaterialTheme.typography.headlineSmall.copy(fontFamily = FontFamily.Monospace),
                            color = resultContent
                        )
                    }
                }
            }
        }

        // Step-by-step derivation
        OutlinedCard(modifier = Modifier.fillMaxWidth()) {
            Column(
                modifier = Modifier.padding(16.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Text("Các bước giải chi tiết", style = MaterialTheme.typography.titleMedium)
                HorizontalDivider()
                val steps = when (solution) {
                    is SolutionState.TwoRealRoots -> solution.steps
                    is SolutionState.DoubleRoot -> solution.steps
                    is SolutionState.ComplexRoots -> solution.steps
                    is SolutionState.LinearEquation -> solution.steps
                }
                steps.forEachIndexed { idx, step ->
                    Text(
                        text = "${idx + 1}. $step",
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }
        }
    }
}

@Composable
private fun PresetChip(label: String, selected: Boolean, onClick: () -> Unit) {
    FilterChip(
        selected = selected,
        onClick = onClick,
        label = { Text(label) }
    )
}

@Composable
private fun CoeffField(
    label: String,
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    OutlinedTextField(
        value = value,
        onValueChange = { input ->
            if (input.isEmpty() || input == "-" || input.matches(Regex("^-?\\d*\\.?\\d*$"))) {
                onValueChange(input)
            }
        },
        label = { Text(label) },
        singleLine = true,
        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal),
        modifier = modifier
    )
}

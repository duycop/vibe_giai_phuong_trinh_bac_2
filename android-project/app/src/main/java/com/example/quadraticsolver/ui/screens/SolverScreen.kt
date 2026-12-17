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
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import com.example.quadraticsolver.R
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
    val equationText = QuadraticSolver.formatEquation(a, b, c)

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
            PresetChip(
                label = stringResource(R.string.preset_two_roots),
                selected = a == 1.0 && b == -3.0 && c == -4.0
            ) {
                aText = "1"; bText = "-3"; cText = "-4"
            }
            PresetChip(
                label = stringResource(R.string.preset_double_root),
                selected = a == 1.0 && b == -4.0 && c == 4.0
            ) {
                aText = "1"; bText = "-4"; cText = "4"
            }
            PresetChip(
                label = stringResource(R.string.preset_complex_roots),
                selected = a == 1.0 && b == 2.0 && c == 5.0
            ) {
                aText = "1"; bText = "2"; cText = "5"
            }
            PresetChip(
                label = stringResource(R.string.preset_linear),
                selected = a == 0.0 && b == 2.0 && c == -6.0
            ) {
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
                        text = equationText,
                        style = MaterialTheme.typography.titleMedium.copy(
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Bold
                        ),
                        color = MaterialTheme.colorScheme.primary
                    )
                    IconButton(onClick = { aText = "1"; bText = "-3"; cText = "-4" }) {
                        Icon(
                            imageVector = Icons.Rounded.Refresh,
                            contentDescription = stringResource(R.string.reset_default)
                        )
                    }
                }

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    CoeffField(stringResource(R.string.coeff_a), aText, { aText = it }, Modifier.weight(1f))
                    CoeffField(stringResource(R.string.coeff_b), bText, { bText = it }, Modifier.weight(1f))
                    CoeffField(stringResource(R.string.coeff_c), cText, { cText = it }, Modifier.weight(1f))
                }

                Text(
                    text = stringResource(R.string.slider_a_label, QuadraticSolver.fmt(a)),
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
                    text = stringResource(R.string.graph_title),
                    style = MaterialTheme.typography.titleMedium
                )
                ParabolaCanvas(a = a, b = b, c = c, solution = solution)
                Text(
                    text = stringResource(R.string.graph_legend),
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
                        Text(
                            text = stringResource(R.string.result_two_real_title),
                            style = MaterialTheme.typography.titleMedium,
                            color = resultContent
                        )
                        Text(
                            text = stringResource(
                                R.string.result_two_real_roots,
                                QuadraticSolver.fmt(solution.x1),
                                QuadraticSolver.fmt(solution.x2)
                            ),
                            style = MaterialTheme.typography.headlineSmall.copy(fontFamily = FontFamily.Monospace),
                            color = resultContent
                        )
                        Text(
                            text = stringResource(R.string.result_delta_value, QuadraticSolver.fmt(solution.delta)),
                            style = MaterialTheme.typography.bodyMedium,
                            color = resultContent
                        )
                    }
                    is SolutionState.DoubleRoot -> {
                        Text(
                            text = stringResource(R.string.result_double_title),
                            style = MaterialTheme.typography.titleMedium,
                            color = resultContent
                        )
                        Text(
                            text = stringResource(R.string.result_double_root, QuadraticSolver.fmt(solution.x)),
                            style = MaterialTheme.typography.headlineSmall.copy(fontFamily = FontFamily.Monospace),
                            color = resultContent
                        )
                        Text(
                            text = stringResource(R.string.result_delta_zero),
                            style = MaterialTheme.typography.bodyMedium,
                            color = resultContent
                        )
                    }
                    is SolutionState.ComplexRoots -> {
                        Text(
                            text = stringResource(R.string.result_complex_title),
                            style = MaterialTheme.typography.titleMedium,
                            color = resultContent
                        )
                        Text(
                            text = stringResource(
                                R.string.result_complex_roots,
                                QuadraticSolver.fmt(solution.realPart),
                                QuadraticSolver.fmt(solution.imagPart)
                            ),
                            style = MaterialTheme.typography.titleMedium.copy(fontFamily = FontFamily.Monospace),
                            color = resultContent
                        )
                        Text(
                            text = stringResource(R.string.result_delta_negative, QuadraticSolver.fmt(solution.delta)),
                            style = MaterialTheme.typography.bodyMedium,
                            color = resultContent
                        )
                    }
                    is SolutionState.LinearEquation -> {
                        Text(
                            text = stringResource(R.string.result_linear_title),
                            style = MaterialTheme.typography.titleMedium,
                            color = resultContent
                        )
                        val text = when {
                            solution.infiniteSolutions -> stringResource(R.string.result_infinite)
                            solution.root != null -> stringResource(R.string.result_single_root, QuadraticSolver.fmt(solution.root))
                            else -> stringResource(R.string.result_no_solution)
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

        // Localized Step-by-step derivation
        val steps = buildLocalizedSteps(equationText, solution)
        OutlinedCard(modifier = Modifier.fillMaxWidth()) {
            Column(
                modifier = Modifier.padding(16.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Text(stringResource(R.string.steps_title), style = MaterialTheme.typography.titleMedium)
                HorizontalDivider()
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
private fun buildLocalizedSteps(
    equationText: String,
    solution: SolutionState
): List<String> {
    return when (solution) {
        is SolutionState.TwoRealRoots -> listOf(
            stringResource(R.string.step_equation, equationText),
            stringResource(
                R.string.step_coefficients,
                QuadraticSolver.fmt(solution.a),
                QuadraticSolver.fmt(solution.b),
                QuadraticSolver.fmt(solution.c)
            ),
            stringResource(
                R.string.step_delta,
                QuadraticSolver.fmt(solution.b),
                QuadraticSolver.fmt(solution.a),
                QuadraticSolver.fmt(solution.c),
                QuadraticSolver.fmt(solution.delta)
            ),
            stringResource(
                R.string.step_vertex,
                QuadraticSolver.fmt(solution.vertexX),
                QuadraticSolver.fmt(solution.vertexY)
            ),
            stringResource(R.string.step_two_real_reason),
            stringResource(R.string.step_x1, QuadraticSolver.fmt(solution.x1)),
            stringResource(R.string.step_x2, QuadraticSolver.fmt(solution.x2))
        )
        is SolutionState.DoubleRoot -> listOf(
            stringResource(R.string.step_equation, equationText),
            stringResource(
                R.string.step_coefficients,
                QuadraticSolver.fmt(solution.a),
                QuadraticSolver.fmt(solution.b),
                QuadraticSolver.fmt(solution.c)
            ),
            stringResource(
                R.string.step_delta,
                QuadraticSolver.fmt(solution.b),
                QuadraticSolver.fmt(solution.a),
                QuadraticSolver.fmt(solution.c),
                QuadraticSolver.fmt(solution.delta)
            ),
            stringResource(
                R.string.step_vertex,
                QuadraticSolver.fmt(solution.vertexX),
                QuadraticSolver.fmt(solution.vertexY)
            ),
            stringResource(R.string.step_double_reason),
            stringResource(R.string.step_double_x, QuadraticSolver.fmt(solution.x))
        )
        is SolutionState.ComplexRoots -> listOf(
            stringResource(R.string.step_equation, equationText),
            stringResource(
                R.string.step_coefficients,
                QuadraticSolver.fmt(solution.a),
                QuadraticSolver.fmt(solution.b),
                QuadraticSolver.fmt(solution.c)
            ),
            stringResource(
                R.string.step_delta,
                QuadraticSolver.fmt(solution.b),
                QuadraticSolver.fmt(solution.a),
                QuadraticSolver.fmt(solution.c),
                QuadraticSolver.fmt(solution.delta)
            ),
            stringResource(
                R.string.step_vertex,
                QuadraticSolver.fmt(solution.vertexX),
                QuadraticSolver.fmt(solution.vertexY)
            ),
            stringResource(R.string.step_complex_reason),
            stringResource(
                R.string.step_complex_x1,
                QuadraticSolver.fmt(solution.realPart),
                QuadraticSolver.fmt(solution.imagPart)
            ),
            stringResource(
                R.string.step_complex_x2,
                QuadraticSolver.fmt(solution.realPart),
                QuadraticSolver.fmt(solution.imagPart)
            )
        )
        is SolutionState.LinearEquation -> when {
            solution.infiniteSolutions -> listOf(
                stringResource(R.string.step_linear_zero_all),
                stringResource(R.string.step_linear_infinite)
            )
            solution.root == null -> listOf(
                stringResource(R.string.step_linear_impossible, QuadraticSolver.fmt(solution.c)),
                stringResource(R.string.step_linear_no_solution)
            )
            else -> listOf(
                stringResource(
                    R.string.step_linear_form,
                    QuadraticSolver.fmt(solution.b),
                    QuadraticSolver.fmt(solution.c)
                ),
                stringResource(R.string.step_linear_root, QuadraticSolver.fmt(solution.root))
            )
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

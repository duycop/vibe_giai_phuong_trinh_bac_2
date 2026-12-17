package com.example.quadraticsolver

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Calculate
import androidx.compose.material.icons.outlined.Info
import androidx.compose.material.icons.outlined.MenuBook
import androidx.compose.material.icons.rounded.Calculate
import androidx.compose.material.icons.rounded.Info
import androidx.compose.material.icons.rounded.MenuBook
import androidx.compose.material3.CenterAlignedTopAppBar
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import com.example.quadraticsolver.ui.screens.AuthorScreen
import com.example.quadraticsolver.ui.screens.IntroScreen
import com.example.quadraticsolver.ui.screens.SolverScreen
import com.example.quadraticsolver.ui.theme.QuadraticSolverTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            QuadraticSolverTheme {
                QuadraticSolverApp()
            }
        }
    }
}

private enum class AppDestination(
    val title: String,
    val navLabel: String,
    val selectedIcon: ImageVector,
    val unselectedIcon: ImageVector
) {
    INTRO(
        title = "Giới thiệu bài toán",
        navLabel = "Giới thiệu",
        selectedIcon = Icons.Rounded.MenuBook,
        unselectedIcon = Icons.Outlined.MenuBook
    ),
    SOLVER(
        title = "Giải phương trình bậc hai",
        navLabel = "Giải toán",
        selectedIcon = Icons.Rounded.Calculate,
        unselectedIcon = Icons.Outlined.Calculate
    ),
    AUTHOR(
        title = "Thông tin tác giả",
        navLabel = "Tác giả",
        selectedIcon = Icons.Rounded.Info,
        unselectedIcon = Icons.Outlined.Info
    )
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun QuadraticSolverApp() {
    var selectedTab by rememberSaveable { mutableIntStateOf(0) }
    val destinations = AppDestination.entries
    val current = destinations[selectedTab]

    Scaffold(
        topBar = {
            CenterAlignedTopAppBar(
                title = { Text(current.title) }
            )
        },
        bottomBar = {
            NavigationBar {
                destinations.forEachIndexed { index, destination ->
                    val selected = selectedTab == index
                    NavigationBarItem(
                        selected = selected,
                        onClick = { selectedTab = index },
                        icon = {
                            Icon(
                                imageVector = if (selected) destination.selectedIcon else destination.unselectedIcon,
                                contentDescription = destination.navLabel
                            )
                        },
                        label = { Text(destination.navLabel) }
                    )
                }
            }
        }
    ) { innerPadding ->
        when (current) {
            AppDestination.INTRO -> IntroScreen(
                onStartSolving = { selectedTab = AppDestination.SOLVER.ordinal },
                modifier = Modifier.padding(innerPadding)
            )
            AppDestination.SOLVER -> SolverScreen(
                modifier = Modifier.padding(innerPadding)
            )
            AppDestination.AUTHOR -> AuthorScreen(
                modifier = Modifier.padding(innerPadding)
            )
        }
    }
}

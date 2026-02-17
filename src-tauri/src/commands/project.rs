use serde::Serialize;
use std::fs;
use std::path::Path;

#[derive(Serialize)]
pub struct ProjectInfo {
    pub name: String,
    pub path: String,
    pub has_aios: bool,
    pub has_claude_md: bool,
    pub stories_count: usize,
}

#[tauri::command]
pub fn scan_projects(root_path: String) -> Result<Vec<ProjectInfo>, String> {
    let root = Path::new(&root_path);
    let mut projects = Vec::new();

    let entries = fs::read_dir(root).map_err(|e| format!("Erro ao escanear: {}", e))?;

    for entry in entries.flatten() {
        let path = entry.path();
        if !path.is_dir() {
            continue;
        }

        let name = path.file_name().unwrap_or_default().to_string_lossy().to_string();

        // Skip hidden and system dirs
        if name.starts_with('.') || name == "node_modules" || name == "Library" {
            continue;
        }

        let has_aios = path.join(".aios-core").exists();
        let has_claude_md = path.join("CLAUDE.md").exists() || path.join(".claude").exists();

        if has_aios || has_claude_md {
            let stories_count = count_stories(&path);
            projects.push(ProjectInfo {
                name,
                path: path.to_string_lossy().to_string(),
                has_aios,
                has_claude_md,
                stories_count,
            });
        }
    }

    Ok(projects)
}

#[tauri::command]
pub fn detect_aios_project(path: String) -> Result<ProjectInfo, String> {
    let project_path = Path::new(&path);

    if !project_path.exists() {
        return Err("Caminho nao encontrado".to_string());
    }

    let name = project_path
        .file_name()
        .unwrap_or_default()
        .to_string_lossy()
        .to_string();

    let has_aios = project_path.join(".aios-core").exists();
    let has_claude_md =
        project_path.join("CLAUDE.md").exists() || project_path.join(".claude").exists();
    let stories_count = count_stories(project_path);

    Ok(ProjectInfo {
        name,
        path: path,
        has_aios,
        has_claude_md,
        stories_count,
    })
}

fn count_stories(project_path: &Path) -> usize {
    let stories_dir = project_path.join("docs").join("stories");
    if !stories_dir.exists() {
        return 0;
    }

    fs::read_dir(stories_dir)
        .map(|entries| {
            entries
                .flatten()
                .filter(|e| {
                    e.path()
                        .extension()
                        .map(|ext| ext == "md")
                        .unwrap_or(false)
                })
                .count()
        })
        .unwrap_or(0)
}

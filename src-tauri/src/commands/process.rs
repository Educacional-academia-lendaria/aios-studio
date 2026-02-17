use std::io::{BufRead, BufReader};
use std::process::{Command, Stdio};
use tauri::{AppHandle, Emitter};

#[tauri::command]
pub async fn run_claude(
    app: AppHandle,
    project_path: String,
    agent: String,
    command: String,
) -> Result<String, String> {
    let prompt = format!("@{} *{}", agent, command);

    let mut child = Command::new("claude")
        .args(["--print", &prompt])
        .current_dir(&project_path)
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .map_err(|e| format!("Falha ao iniciar Claude Code: {}", e))?;

    let stdout = child.stdout.take().ok_or("Falha ao capturar stdout")?;
    let reader = BufReader::new(stdout);

    let mut full_output = String::new();

    for line in reader.lines() {
        match line {
            Ok(text) => {
                app.emit("claude-output", &text).ok();
                full_output.push_str(&text);
                full_output.push('\n');
            }
            Err(e) => {
                app.emit("claude-error", &e.to_string()).ok();
            }
        }
    }

    let status = child.wait().map_err(|e| e.to_string())?;

    if status.success() {
        Ok(full_output)
    } else {
        Err(format!("Claude Code saiu com codigo: {}", status))
    }
}

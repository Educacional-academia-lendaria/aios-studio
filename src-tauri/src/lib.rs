mod commands;

use commands::{filesystem, process, project};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_process::init())
        .invoke_handler(tauri::generate_handler![
            process::run_claude,
            filesystem::read_text_file,
            filesystem::write_text_file,
            filesystem::list_directory,
            project::scan_projects,
            project::detect_aios_project,
        ])
        .run(tauri::generate_context!())
        .expect("erro ao executar AIOS Studio");
}

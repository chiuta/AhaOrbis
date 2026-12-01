// Thin shell: no business logic, no network plugins, no telemetry (ADR 0004).
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("error while running AhaOrbis");
}

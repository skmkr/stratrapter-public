mod commands;
mod config;
mod db;
mod domain;
mod states;
use commands::{
    get_app_setting, get_config, notify_ready_for_attributes, open_feature_window,
    upsert_app_settings, write_log,
};
use config::{load_config, resolve_config_path};
use dirs::data_dir;
use flexi_logger::{AdaptiveFormat, Cleanup, Criterion, Duplicate, FileSpec, Logger, Naming};
use states::{DbState, FeatureAttributesState};

// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let secret_key = "your-secret-key-32bytesexactly!!"; //NOTE:からなず生成時と同じキーにすること　& きっちり32byteにすること
    let config_path = resolve_config_path();
    let app_config =
        load_config(config_path.to_str().unwrap(), secret_key).expect("failed load configfile");

    let log_dir = data_dir()
        .map(|p| p.join("stratrapter/logs"))
        .expect("ログディレクトリが取得できません");

    Logger::try_with_str(&app_config.log_level)
        .unwrap()
        .duplicate_to_stderr(Duplicate::All)
        .adaptive_format_for_stderr(AdaptiveFormat::Default)
        .log_to_file(FileSpec::default().directory(log_dir).basename("app"))
        .rotate(
            Criterion::Size(5_000_000), // 5MBでローテーション
            Naming::Numbers,
            Cleanup::KeepLogFiles(20), // 最大20世代保持
        )
        .format(|writer, now, record| {
            writeln!(
                writer,
                "[{}] [{}] {}",
                now.now().format("%Y-%m-%d %H:%M:%S"),
                record.level(),
                record.args()
            )
        })
        .start()
        .unwrap();

    tauri::Builder::default()
        .manage(FeatureAttributesState::default())
        .manage(DbState::default())
        .manage(app_config)
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            open_feature_window,
            notify_ready_for_attributes,
            write_log,
            get_config,
            upsert_app_settings,
            get_app_setting,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

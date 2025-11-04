use crate::config::AppConfig;
use crate::domain::AppSetting;
use crate::states::DbState;
use crate::states::FeatureAttributesState;
use serde_json::Value;
use tauri::{AppHandle, Emitter, Manager, State, WebviewUrl, WebviewWindowBuilder};
use tokio::time::{sleep, Duration};

#[tauri::command]
pub fn open_feature_window(app_handle: AppHandle, attributes: Value) {
    let label: &str = "child-feature-window"; // NOTE:ウィンドウの一意並べる
    let state = app_handle.state::<FeatureAttributesState>();

    *state.attributes.lock().unwrap() = attributes.clone();
    if let Some(window) = app_handle.get_webview_window(label) {
        //同一のラベルを持つウィンドウがすでにある場合再利用する。
        window.set_focus().unwrap();
        window.emit("set-attributes", attributes).unwrap();
    } else {
        WebviewWindowBuilder::new(
            &app_handle,
            label,
            WebviewUrl::App("feature".into()), // 表示するページ
        )
        .title("属性")
        .resizable(true)
        .inner_size(400.0, 600.0) //仮
        .focused(true)
        .build()
        .unwrap();

        //win.emit("set-attributes", attributes).unwrap();
    }
}

///
/// 属性カードの表示が早すぎて表示内容が何も無いので表示可能になるのをまち通知する
///
#[tauri::command]
pub async fn notify_ready_for_attributes(
    app_handle: AppHandle,
    state: State<'_, FeatureAttributesState>,
) -> Result<(), String> {
    let label = "child-feature-window";

    for _ in 0..10 {
        if let Some(window) = app_handle.get_webview_window(label) {
            let attributes = state.attributes.lock().unwrap().clone();
            window.emit("set-attributes", attributes).unwrap();
            return Ok(());
        }

        sleep(Duration::from_millis(50)).await;
    }

    Err("Failed to get window after retrying".into())
}

///
/// logger
///
#[tauri::command]
pub fn write_log(level: &str, message: &str) -> Result<(), String> {
    match level.to_lowercase().as_str() {
        "trace" => log::trace!("{}", message),
        "debug" => log::debug!("{}", message),
        "info" => log::info!("{}", message),
        "warn" => log::warn!("{}", message),
        "error" => log::error!("{}", message),
        _ => return Err("無効なログレベル".into()),
    }
    Ok(())
}

///
/// config取得
///
#[tauri::command]
pub fn get_config(config: State<'_, AppConfig>) -> AppConfig {
    config.inner().clone()
}

#[tauri::command]
pub async fn upsert_app_settings(
    db_state: State<'_, DbState>,
    settings: Vec<AppSetting>,
) -> Result<(), String> {
    // Mutex<Database> をロックして取り出す
    let mut db = db_state.0.lock().map_err(|e| e.to_string())?;
    db.replace_all(settings).map_err(|e| e.to_string())
}

/// key に対応する value を１件だけ返す
#[tauri::command]
pub async fn get_app_setting(
    db_state: State<'_, DbState>,
    key: String,
) -> Result<Option<String>, String> {
    let db = db_state.0.lock().map_err(|e| e.to_string())?;
    db.get_value(&key).map_err(|e| e.to_string())
}

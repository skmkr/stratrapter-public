use serde_json::Value;
use std::sync::Mutex;

#[derive(Debug, Default)]
pub struct FeatureAttributesState {
    /// ウィンドウ間で共有する JSON 属性
    pub attributes: Mutex<Value>,
}

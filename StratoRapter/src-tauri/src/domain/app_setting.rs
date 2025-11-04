//アプリケーションセッティングの構造体

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub struct AppSetting {
    pub key: String,
    pub value: String,
}

impl AppSetting {
    /// 未使用だが定義だけはするので, clippyで無視する
    #[allow(dead_code)]
    pub fn new(key: impl Into<String>, value: impl Into<String>) -> Self {
        let key = key.into();
        // TODO:Panicさせないで無視するとかがいいかも。
        if key.is_empty() {
            panic!("AppSetting.key must not be empty");
        }
        Self {
            key,
            value: value.into(),
        }
    }
}

use aes::Aes256;
use block_padding::Pkcs7;
use cbc::cipher::{BlockDecryptMut, KeyIvInit};
use cbc::Decryptor;
use serde::{Deserialize, Serialize};
use std::path::PathBuf;
use std::{env, fs};

type Aes256CbcDec = Decryptor<Aes256>;

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct AppConfig {
    pub api_domain: String,
    pub log_level: String,
    pub tenant_id: Option<String>,
    pub version: Option<String>,
}

pub fn load_config(path: &str, key: &str) -> Result<AppConfig, Box<dyn std::error::Error>> {
    let encrypted = fs::read(path)?;

    let key_bytes = key.as_bytes();

    if key_bytes.len() != 32 {
        return Err("鍵は32バイト（256bit）である必要があります".into());
    }

    let iv = [0u8; 16]; // 固定IV。暗号化時と一致させること！

    let mut buf = encrypted.clone();
    let cipher = Aes256CbcDec::new_from_slices(key_bytes, &iv)
        .map_err(|e| format!("暗号器初期化失敗: {:?}", e))?;

    let decrypted = cipher
        .decrypt_padded_mut::<Pkcs7>(&mut buf)
        .map_err(|e| format!("復号に失敗しました: {:?}", e))?;

    let config: AppConfig = serde_json::from_slice(decrypted)?;
    Ok(config)
}

pub fn resolve_config_path() -> PathBuf {
    let exe_dir = env::current_exe()
        .expect("実行ファイルのパスが取得できません")
        .parent()
        .expect("親ディレクトリが取得できません")
        .to_path_buf();

    exe_dir.join("config.enc")
}

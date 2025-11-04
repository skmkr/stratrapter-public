// src-tauri/src/db.rs
use crate::domain::AppSetting;
use rusqlite::{params, Connection, Result};

pub struct Database {
    conn: Connection,
}

impl Database {
    /// アプリ起動時に一度だけ呼ぶ想定
    pub fn new(path: &str) -> Result<Self> {
        let conn = Connection::open(path)?;
        Ok(Self { conn })
    }

    /// テーブルがなければ作成
    pub fn init_table(&self) -> Result<()> {
        self.conn.execute_batch(
            "CREATE TABLE IF NOT EXISTS appsetting (
         key   TEXT PRIMARY KEY,
         value TEXT NOT NULL
       );",
        )
    }

    /// 既存データをすべて消してから一括挿入
    pub fn replace_all(&mut self, settings: Vec<AppSetting>) -> Result<()> {
        let tx = self.conn.transaction()?;
        tx.execute_batch("DELETE FROM appsetting;")?;
        {
            let mut stmt = tx.prepare("INSERT INTO appsetting (key, value) VALUES (?1, ?2)")?;
            for s in settings {
                stmt.execute(params![s.key, s.value])?;
            }
        }
        tx.commit()?;
        Ok(())
    }

    /// key 指定で value を１件だけ返す
    pub fn get_value(&self, key: &str) -> Result<Option<String>> {
        let mut stmt = self
            .conn
            .prepare("SELECT value FROM appsetting WHERE key = ?1 LIMIT 1")?;
        let mut rows = stmt.query(params![key])?;
        if let Some(row) = rows.next()? {
            Ok(Some(row.get(0)?))
        } else {
            Ok(None)
        }
    }
}

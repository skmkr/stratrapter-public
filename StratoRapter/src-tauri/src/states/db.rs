use crate::db::Database;
use anyhow::Result;
use std::{env, sync::Mutex};

pub struct DbState(pub Mutex<Database>);

impl DbState {
    pub fn new(path: &str) -> Result<Self> {
        let db = Database::new(path)?;
        db.init_table()?;
        Ok(Self(Mutex::new(db)))
    }
}

impl Default for DbState {
    fn default() -> Self {
        let exe_path = env::current_exe().expect("failt to get exe path");
        let exe_dir = exe_path.parent().expect("failed to get exe parent dir");
        let db_path = exe_dir.join("app.db");

        Self::new(db_path.to_str().expect("db path is not valid utf-8"))
            .expect("failed to init DbState")
    }
}

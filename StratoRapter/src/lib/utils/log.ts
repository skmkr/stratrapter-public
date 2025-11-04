import { invoke } from '@tauri-apps/api/core';

export async function log(level: 'info' | 'error' | 'debug' | 'warn' | 'trace', message: string) {
  await invoke('write_log', { level, message });
}

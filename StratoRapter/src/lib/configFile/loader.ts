import { invoke } from '@tauri-apps/api/core';
import type { AppStaticConfigFile } from './types'; // 上の型を定義しておくと便利

/**
 * コンフィグを返す
 * @returns コンフィグ構造体
 * @type {AppStaticConfigFile}
 */
export async function getAppStaticConfig(): Promise<AppStaticConfigFile> {
  return await invoke<AppStaticConfigFile>('get_config');
}

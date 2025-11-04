<script lang="ts">
  import { onMount } from 'svelte';
  import Map from '../components/map.svelte';
  import SideBar from '../components/sideBar.svelte';
  import { getApiClient, type AppSettingMap } from '../lib/api';
  import { invoke } from '@tauri-apps/api/core';
  import { log } from '$lib/utils';
  import { getAppStaticConfig, appStaticConfigStore } from '$lib/configFile';

  //APIからappsettingデータを取得してsqliteに登録する
  //APIで設定をfetchする
  //APIで取得したデータの型変換
  //sqliteへの登録
  type AppSetting = { key: string; value: string };

  onMount(async () => {
    try {
      //起動時のコンフィグファイル読み込み
      const cfg = await getAppStaticConfig();
      appStaticConfigStore.set(cfg);
      const apiClient = getApiClient();
      const mapSetting: AppSettingMap = await apiClient.services.appDynamicSetting.fetchAll();
      log('debug', 'mapSetting');
      const settings: AppSetting[] = Object.entries(mapSetting).map(([key, value]) => ({
        key: key,
        value: JSON.stringify(value),
      }));
      log('debug', JSON.stringify(settings[0]));
      await invoke('upsert_app_settings', { settings });
      log('debug', 'involke upsert');
    } catch (error) {
      const emsg = error instanceof Error ? error.message : String(error);
      log('error', emsg);
    }
  });
</script>

<main class="container">
  <SideBar />
  <div class="map-wrapper">
    <Map />
  </div>
</main>

<style>
  .container {
    display: flex;
    height: 100vh; /* ビューポート全高 */
    margin: 0; /* 余計な余白を消す */
  }

  .map-wrapper {
    flex: 1; /* サイドバー以外の領域を全部取る */
  }
</style>

<script lang="ts">
  import { onMount } from 'svelte';
  import {
    initMapControllers,
    layerController,
    eventManager,
    ClickListenerToken,
  } from '$lib/map/index';
  import 'ol/ol.css';
  import { invoke } from '@tauri-apps/api/core';
  import { getOrThrow } from '$lib/utils';
  import { log } from '$lib/utils';

  let mapDiv: HTMLElement;

  onMount(() => {
    try {
      log('info', 'map.onMount start');
      //svelteのストアでmapController, layerControllerを作成, 保存
      initMapControllers(mapDiv);
      const lc = getOrThrow(layerController);
      lc.initDefaultBg();
      const em = getOrThrow(eventManager);

      //地物を小画面で表示するイベントハンドラ
      em.onFeatureClick(ClickListenerToken.ShowAttributeCard, feature => {
        const attributes = feature.getProperties();
        invoke('open_feature_window', { attributes });
      });
      //デフォルトのフィルター
      em.setLayerFilter(lc.getVisibleNonBaseLayerFilter());
      em.init();
    } catch (error) {
      let msg: string;
      if (typeof error === 'string') {
        msg = error;
      } else if (error instanceof Error) {
        msg = error.message;
      } else {
        msg = String(error);
      }
      console.error(msg);
    }
  });
</script>

<div bind:this={mapDiv} class="map"></div>

<style>
  .map {
    width: 100%;
    height: 100%;
  }
</style>

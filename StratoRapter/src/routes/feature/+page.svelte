<script lang="ts">
  import { onMount } from 'svelte';
  import { listen } from '@tauri-apps/api/event';
  import { invoke } from '@tauri-apps/api/core';
  import AttributeTable from '../../components/AttributeTable.svelte';

  //TODO:属性の型定義をきちんとする
  let attributes: Record<string, unknown> = {};
  onMount(() => {
    console.log('1');
    listen('set-attributes', event => {
      const payload = event.payload;
      console.log(event);
      if (typeof payload == 'object' && payload !== null && !Array.isArray(payload)) {
        attributes = structuredClone(payload as Record<string, unknown>);
        console.log('payload is exists');
      } else {
        console.warn('Invalid payload received:', payload);
      }
    });

    // Rust 側に準備完了を通知（このタイミングで emit が飛ぶ）
    invoke('notify_ready_for_attributes')
      .then(() => console.log('ready通知完了'))
      .catch(err => console.error('invoke error', err));
    console.log('2');
  });
</script>

<div class="page">
  <h1>属性情報</h1>
  <div class="content-area">
    <AttributeTable {attributes} />
  </div>
</div>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
    overflow: hidden; /* ページ全体のスクロールを抑える（テスト用） */
  }
  .page {
    height: 100%;
    display: flex;
    flex-direction: column;
  }
  .content-area {
    flex: 1;
    min-height: 0;
    overflow: hidden;
  }
  h1 {
    margin: 0.5rem 0;
    padding: 0;
    font-size: 1.2rem;
  }
</style>

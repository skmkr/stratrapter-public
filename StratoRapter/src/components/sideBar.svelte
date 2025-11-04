<script lang="ts">
  import BgMapSelector from './BgMapSelector.svelte';
  import LayerTree from './LayerTree.svelte';
</script>

<div class="sidebar">
  <div>
    <div>背景図</div>
  </div>
  <BgMapSelector />
  <div>
    <div>レイヤー</div>
  </div>
  <LayerTree />
</div>

<style>
  .sidebar {
    width: 250px; /* 固定幅 */
    height: 100vh; /* 画面全体の高さ */
    background-color: #c2cbde; /* 仮の背景色 */
    /*padding: 1rem;*/
    box-shadow: 2px 0 5px rgba(237, 244, 235, 0.1);
    overflow-y: auto; /* 内容が多い場合はスクロール可能に */
  }
</style>

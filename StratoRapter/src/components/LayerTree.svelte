<script lang="ts">
  import { layerController } from '$lib/map';
  //TODO:外部から値を受け取って表示するようにする
  let layers = [
    {
      id: 'test1',
      name: 'Layer1',
      url: 'http://mapserver/mvt/test1/{z}/{x}/{y}.mvt',
      checked: false,
    },
    {
      id: 'test2',
      name: 'Layer2',
      url: 'http://mapserver/mvt/test2/{z}/{x}/{y}.mvt',
      checked: false,
    },
  ];
  //NOTE:
  $: lc = $layerController;
  function toggleLayer(layer: { id: string; name?: string; url: string; checked: boolean }) {
    //layer.checked = !layer.checked;
    if (!lc) {
      console.error('lc is undefined');
      return;
    }

    if (layer.checked) {
      lc.addMvtLayer(layer.url, 'blue', layer.id);
    } else {
      lc.removeLayerById(layer.id);
    }
  }
</script>

<div class="layer-tree">
  {#each layers as layer (layer.id)}
    <div class="layer-item">
      <label>
        <input type="checkbox" bind:checked={layer.checked} on:change={() => toggleLayer(layer)} />
        {layer.name}
      </label>
    </div>
  {/each}
</div>

<style>
  .layer-tree {
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 8px;
    /*width: 100%;*/
  }
  .layer-item {
    margin-bottom: 8px;
  }
</style>

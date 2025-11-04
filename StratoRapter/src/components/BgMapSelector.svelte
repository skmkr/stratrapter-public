<script lang="ts">
  import { get } from 'svelte/store';
  import { layerController } from '$lib/map';

  function change(event: Event) {
    const target = event.target as HTMLInputElement;
    const value = target.value;
    const lc = get(layerController);
    if (!lc) {
      //TODO:もうちょっときれいな方法にしたいが基本的にはundefinedはありえない想定。
      console.error('lc is undefined');
      return;
    }
    console.log(`chage.value = ${value}`);
    lc.changeBaseMap(value);
  }
</script>

<div class="radio-inputs">
  <label class="radio">
    <input type="radio" name="radio" value="std" on:change={change} />
    <span class="name">標準</span>
  </label>
  <label class="radio">
    <input type="radio" name="radio" value="pale" checked on:change={change} />
    <span class="name">淡色</span>
  </label>
</div>

<style>
  .radio-inputs {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    border-radius: 0.5rem;
    background-color: #eee;
    box-sizing: border-box;
    box-shadow: 0 0 0px 1px rgba(0, 0, 0, 0.06);
    padding: 0.25rem;
    width: 100%;
    font-size: 14px;
  }

  .radio-inputs .radio {
    flex: 1 1 auto;
    text-align: center;
  }

  .radio-inputs .radio input {
    display: none;
  }

  .radio-inputs .radio .name {
    display: flex;
    cursor: pointer;
    align-items: center;
    justify-content: center;
    border-radius: 0.5rem;
    border: none;
    padding: 0.5rem 0;
    color: rgba(51, 65, 85, 1);
    transition: all 0.15s ease-in-out;
  }

  .radio-inputs .radio input:checked + .name {
    background-color: #fff;
    font-weight: 600;
  }
</style>

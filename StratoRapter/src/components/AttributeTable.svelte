<script lang="ts">
  export let attributes: Record<string, unknown> = {};
</script>

<div class="content">
  <table class="attribute-table">
    <thead>
      <tr>
        <th>項目</th>
        <th>値</th>
      </tr>
    </thead>
    <tbody>
      {#each Object.entries(attributes) as [key, value] (key)}
        <tr>
          <td>{key}</td>
          <td>
            {#if typeof value === 'object' && value !== null}
              <pre>{JSON.stringify(value, null, 2)}</pre>
              <!-- オブジェクト・配列は整形表示 -->
            {:else}
              {String(value)}
            {/if}
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<style>
  .content {
    height: 100%;
    overflow: auto;
  }
  .attribute-table {
    width: 100%;
    border-collapse: collapse;
    /*margin-top: 1rem;*/
  }

  .attribute-table th,
  .attribute-table td {
    border: 1px solid #ccc;
    padding: 8px;
    text-align: left;
    vertical-align: top;
  }

  .attribute-table th {
    background-color: #f4f4f4;
  }

  pre {
    margin: 0;
    white-space: pre-wrap;
    word-break: break-word;
  }
</style>

import type { Layer } from 'ol/layer';

export class LayerRegistry {
  private layerMap = new Map<string, Layer>();

  add(layer: Layer): void {
    const id = layer.get('id');
    if (typeof id !== 'string') throw new Error('Layer must have string id');
    this.layerMap.set(id, layer);
  }

  get(id: string): Layer | undefined {
    return this.layerMap.get(id);
  }

  remove(id: string): void {
    this.layerMap.delete(id);
  }

  has(id: string): boolean {
    return this.layerMap.has(id);
  }

  getActiveLayerIds(): string[] {
    return Array.from(this.layerMap.keys());
  }
}

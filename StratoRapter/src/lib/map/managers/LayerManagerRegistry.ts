import type { Layer } from 'ol/layer';
import type { ILayerManager } from '../interfaces/IlayerManager';

export class LayerManagerRegistry {
  private regs: ILayerManager[] = [];

  register(m: ILayerManager) {
    this.regs.push(m);
  }
  findManager(layer: Layer) {
    return this.regs.find(m => m.handles(layer));
  }

  tryGetManagerById(id: string): ILayerManager | undefined {
    const mgr = this.regs.find(m => Array.from(m.managedLayerId).find(mngid => mngid === id));
    return mgr;
  }
}

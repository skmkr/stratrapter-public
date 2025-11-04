import type { ILayerManager } from './IlayerManager';

export interface IBaseLayerManager extends ILayerManager {
  changeBaseMap(mapKey: string): void;
}

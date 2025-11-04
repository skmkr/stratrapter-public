// src/lib/map/store.ts
import { MapController } from './controllers/MapController';
import { LayerManagerRegistry } from './managers/LayerManagerRegistry';
import { LayerController } from './controllers/LayersController';
import { LayerRegistry } from './managers/LayerRegistry';
import { createNamedStore, type NamedStrore } from '$lib/utils';
import { EventManager } from './events/EventManager';
// 初期値は undefined。onMount 時にセットする
export const mapController: NamedStrore<MapController | undefined> = createNamedStore(
  'mapController',
  undefined,
);
export const layerController: NamedStrore<LayerController | undefined> = createNamedStore(
  'layerController',
  undefined,
);
export const eventManager: NamedStrore<EventManager | undefined> = createNamedStore(
  'EventManager',
  undefined,
);

export function initMapControllers(target: HTMLElement) {
  const layerReg = new LayerRegistry();
  const mgrReg = new LayerManagerRegistry();
  const mc = new MapController(target, layerReg);
  const lc = new LayerController(mc, mgrReg);
  const em = new EventManager(mc.getMap());
  mapController.set(mc);
  layerController.set(lc);
  eventManager.set(em);
}

import type { Map as OlMap, Feature, MapBrowserEvent } from 'ol';
import type BaseLayer from 'ol/layer/Base';
import type {
  FeatureClickListener,
  ClickListenerKey,
  FeatureHoverListener,
  HoverListenerKey,
} from './EventManager';

/**
 * クリックハンドラ生成ファクトリ
 */
export function createClickHandler(
  map: OlMap,
  layerFilter: (layer: BaseLayer) => boolean,
  clickMap: Map<ClickListenerKey, FeatureClickListener>,
): (evt: MapBrowserEvent<MouseEvent>) => void {
  return evt => {
    map.forEachFeatureAtPixel(
      evt.pixel,
      (feat, layer) => {
        if (!layerFilter(layer as BaseLayer)) return false;
        for (const fn of clickMap.values()) {
          fn(feat as Feature, evt.coordinate as [number, number]);
        }
        return true;
      },
      { layerFilter },
    );
  };
}

/**
 * ホバーハンドラ生成ファクトリ
 */
export function createPointerMoveHandler(
  map: OlMap,
  layerFilter: (layer: BaseLayer) => boolean,
  hoverMap: Map<HoverListenerKey, FeatureHoverListener>,
): (evt: MapBrowserEvent<PointerEvent>) => void {
  return evt => {
    let hit: Feature | null = null;
    map.forEachFeatureAtPixel(
      evt.pixel,
      (feat, layer) => {
        if (!layerFilter(layer as BaseLayer)) return false;
        hit = feat as Feature;
        return true;
      },
      { layerFilter },
    );
    map.getTargetElement().style.cursor = hit ? 'pointer' : '';
    if (hit) {
      for (const fn of hoverMap.values()) {
        fn(hit, [evt.pixel[0], evt.pixel[1]]);
      }
    }
  };
}

import type { Map as OlMap, Feature, MapBrowserEvent } from 'ol';
import type { EventsKey } from 'ol/events';
import type BaseLayer from 'ol/layer/Base';
import { unByKey } from 'ol/Observable';
import { createClickHandler, createPointerMoveHandler } from './EventHandler';
import { ClickListenerToken, HoverListenerToken } from './types';

export type FeatureClickListener = (feature: Feature, coordinate: [number, number]) => void;
export type FeatureHoverListener = (feature: Feature, pixel: [number, number]) => void;

export type ClickListenerKey = (typeof ClickListenerToken)[keyof typeof ClickListenerToken];

export type HoverListenerKey = (typeof HoverListenerToken)[keyof typeof HoverListenerToken];

export class EventManager {
  private map: OlMap;
  private pointerMoveKey: EventsKey | null = null;
  private clickKey: EventsKey | null = null;
  private layerFilter: (layer: BaseLayer) => boolean = () => true;
  private clickCallBackMap = new Map<ClickListenerKey, FeatureClickListener>();
  private hoverCallBackMap = new Map<HoverListenerKey, FeatureHoverListener>();
  private handleClick!: (evt: MapBrowserEvent<MouseEvent>) => void;
  private handlePointMove!: (evt: MapBrowserEvent<PointerEvent>) => void;

  constructor(map: OlMap) {
    this.map = map;
  }

  /** アプリ側でコールバックを登録 */
  onFeatureClick(key: ClickListenerKey, fn: FeatureClickListener) {
    this.clickCallBackMap.set(key, fn);
  }
  onFeatureHover(key: HoverListenerKey, fn: FeatureHoverListener) {
    this.hoverCallBackMap.set(key, fn);
  }

  /** コールバックの削除 */
  unFeatureClickCallback(key: ClickListenerKey) {
    this.clickCallBackMap.delete(key);
  }
  unFeatureHoverCallback(key: HoverListenerKey) {
    this.hoverCallBackMap.delete(key);
  }

  /**
   * ホバー判定対象レイヤの差し替え
   * @param fn
   */
  setLayerFilter(fn: (layer: BaseLayer) => boolean) {
    this.layerFilter = fn;
  }

  /**
   * EventManagerの初期化処理
   */
  init() {
    //イベント登録済みチェック
    if (this.pointerMoveKey || this.clickKey) {
      console.warn('EventManager.init() は既に呼ばれています。二重登録を防止します。');
      return;
    }
    this.handleClick = createClickHandler(this.map, this.layerFilter, this.clickCallBackMap);
    this.handlePointMove = createPointerMoveHandler(
      this.map,
      this.layerFilter,
      this.hoverCallBackMap,
    );
    //Click
    this.clickKey = this.map.on('singleclick', this.handleClick.bind(this));
    //Hover
    this.pointerMoveKey = this.map.on('pointermove', this.handlePointMove.bind(this));
  }

  /**
   * イベント及びそのイベントのコールバックの解除
   */
  dispose() {
    if (this.pointerMoveKey) {
      unByKey(this.pointerMoveKey);
      this.pointerMoveKey = null;
      //コールバックも削除
      this.hoverCallBackMap.clear();
    }
    if (this.clickKey) {
      unByKey(this.clickKey);
      this.clickKey = null;
      //コールバックも削除
      this.clickCallBackMap.clear();
    }
  }
}

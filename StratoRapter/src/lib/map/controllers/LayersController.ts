import { MapController } from './MapController';
import { BaseLayerManager } from '../managers/layers/BaseLayerManager';
import { VectorTileLayerManager } from '../managers/layers/VectorTileLayerManager';
import { LayerManagerRegistry } from '../managers/LayerManagerRegistry';
import type { ILayerManager } from '../interfaces/IlayerManager';
import type { IBaseLayerManager } from '../interfaces/IBaseLayerManager';
import type BaseLayer from 'ol/layer/Base';

//TODO:このコントローラーでDIしているManagerやMcのthrowをキャッチするようにする
export class LayerController {
  private baseLayerManager: IBaseLayerManager;
  private baseVectorLayerManager: ILayerManager;
  private mc: MapController;
  private managerRegistry: LayerManagerRegistry;
  constructor(mapController: MapController, registry: LayerManagerRegistry) {
    this.mc = mapController;
    this.baseLayerManager = new BaseLayerManager(this.mc);
    this.baseVectorLayerManager = new VectorTileLayerManager(this.mc);
    //layerManagerRegistry
    this.managerRegistry = registry;
    this.managerRegistry.register(this.baseLayerManager);
    this.managerRegistry.register(this.baseVectorLayerManager);
  }
  /**
   * 初期化時の背景図設定
   * @param key 地理院地図のキー
   */
  initDefaultBg(key: string = 'pale') {
    console.log('call initDefaultBg');
    this.changeBaseMap(key);
  }

  /**
   *
   * @param mapkey 国土地理院の地図種別の指定
   */
  changeBaseMap(mapkey: string) {
    //直接BaseMapManagerの関数を呼び出す
    this.baseLayerManager.changeBaseMap(mapkey);
  }

  addMvtLayer(url: string, color: string = 'blue', id: string) {
    //TODO:引数にurlを直でわたすのは辞める、そういった情報をコミコミでラップできるようにする。layeridをmaserverのパスに合わせるようにするなど。
    console.log(`url:${url}, color:${color}, id:${id}`);
    this.baseVectorLayerManager.add(id, url, color);
  }

  removeLayerById(id: string) {
    const mgr = this.managerRegistry.tryGetManagerById(id);
    if (!mgr) {
      console.error(`LayerManager not found for layer id="${id}"`);
      return;
    }
    mgr.removeById(id);
  }

  /**
   * 表示してある背景図い外のレイヤを通すフィルタ
   * @returns フィルター関数
   */
  getVisibleNonBaseLayerFilter(): (layer: BaseLayer) => boolean {
    const baseId = this.mc.getBaseGroundLayerID();
    return (layer: BaseLayer) => layer.getVisible() && layer.get('id') !== baseId;
  }
}

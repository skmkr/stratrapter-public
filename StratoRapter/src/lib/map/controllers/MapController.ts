import Map from 'ol/Map';
import View from 'ol/View';
import type { Layer } from 'ol/layer';
import type TileLayer from 'ol/layer/Tile';
import type VectorTileLayer from 'ol/layer/VectorTile';
import { fromLonLat } from 'ol/proj';
import type BaseLayer from 'ol/layer/Base';
import { LayerRegistry } from '../managers/LayerRegistry';

type LayerType = TileLayer | VectorTileLayer | BaseLayer | Layer;
export class MapController {
  private map: Map;
  private lReg;
  constructor(target: HTMLElement, registory: LayerRegistry) {
    this.map = new Map({
      target,
      view: new View({
        center: fromLonLat([139.699, 35.688]), //NOTE:東京都新宿区新宿駅中心
        zoom: 16,
        projection: 'EPSG:3857', //NOTE:とりあえず今はwebmercatorのみ
      }),
    });
    //LayerRegistryの登録
    this.lReg = registory;
  }

  /**
   * getMap
   */
  public getMap() {
    return this.map;
  }
  /**
   * 現在のマップにレイヤを追加する
   * @param layer
   */
  addLayer(layer: LayerType) {
    //レイヤがすでに存在しているなら何もしない
    const exist = this.hasLayerById(layer.get('id'));
    if (exist) {
      console.warn('layer is already exists. Skipp addLayer');
      return;
    }

    this.map.addLayer(layer);
    this.lReg.add(layer as Layer);
  }

  /**
   * 現在のマップからレイヤを除去する
   * @param layer
   */
  removeLayer(layer: LayerType) {
    const exist = this.hasLayerById(layer.get('id'));
    if (!exist) {
      console.warn('layer is not found. Skip remveLayer');
      return;
    }
    this.map.removeLayer(layer);
    this.lReg.remove(layer.get('id'));
  }

  /**
   * id指定でのレイヤ削除
   * @param id
   * @returns
   */
  removeLayerById(id: string) {
    if (!this.hasLayerById(id)) {
      console.warn('layer is not found. Skip remveLayer');
      return;
    }
    const layer = this.map
      .getLayers()
      .getArray()
      .find(l => l.get('id') === id)!; //hasLayerByIdで保証済み

    this.map.removeLayer(layer);
    this.lReg.remove(layer.get('id'));
  }

  /**
   * 背景図の変更
   * zorder0を変更するのでチェックなし。
   * @param layer 背景用タイルレイヤ
   */
  changeBaseLyaer(layer: TileLayer): void {
    // 現在のzIndex=0のレイヤを取得
    const currentLayer = this.map.getLayers().item(0);
    const currentId = currentLayer?.get('id');
    console.log(`currentLayer = ${currentLayer}`);
    console.log(`currentId = ${currentId}`);
    // MapとRegistryの両方から削除
    if (currentLayer && currentId) {
      this.map.removeLayer(currentLayer);
      this.lReg.remove(currentId); // ← LayerRegistryからも削除
    }
    this.map.getLayers().insertAt(0, layer);
  }

  /**
   * 指定レイヤIDが現在のMAPに存在するかのチェック
   * @param id レイヤID
   * @returns 存在する:true しない:false
   */
  hasLayerById(id: string): boolean {
    return this.map
      .getLayers()
      .getArray()
      .some(l => {
        return l.get('id') === id;
      });
  }

  /**
   * 指定したz-orderindexのレイヤIDを返す
   * @param index
   * @returns 指定indexが存在しない場合null
   */
  getLayerIDByZorder(index: number): string | null {
    const layers = this.map
      .getLayers()
      .getArray()
      .slice()
      .sort((a, b) => (a.getZIndex() || 0) - (b.getZIndex() || 0));
    const layer = layers[index];
    if (!layer) {
      return null;
    }
    return layer.get('id');
  }

  /**
   * 背景図IDの取得
   * @returns 取得できない場合null
   */
  getBaseGroundLayerID(): string | null {
    return this.getLayerIDByZorder(0);
  }
  /**
   * @returns 現在のMapで設定されている背景図以外のレイヤ
   */
  getActiveLayerIdsWithoutBaseMap(): string[] {
    const layerIds = this.lReg.getActiveLayerIds();
    return layerIds.filter(id => id !== this.getBaseGroundLayerID());
  }
}

import TileLayer from 'ol/layer/Tile';
import XYZ from 'ol/source/XYZ';
import { MapController } from '../../controllers/MapController';
import type { ILayerManager } from '../../interfaces/IlayerManager';
import type { Layer } from 'ol/layer';

//TODO:エラー時はthrowするようにする
export class BaseLayerManager implements ILayerManager<[]> {
  private layers: Record<string, TileLayer> = {};
  private mc: MapController;
  //NOTE:ベースレイヤは国土地理院地図タイルを使用するのでURLは現在のところ固定とする
  constructor(mapController: MapController) {
    this.mc = mapController;
    this.initialize();
  }
  managedLayerId: Set<string> = new Set<string>();

  handles(layer: Layer): boolean {
    const id = layer.get('id');
    if (id in this.layers) {
      return true;
    }
    return false;
  }

  removeById(id: string): void {
    if (!this.managedLayerId.has(id)) {
      throw new Error(`Layer ${id} not found`);
    }
    this.mc.removeLayerById(id);
    this.managedLayerId.delete(id);
  }

  initialize() {
    // 定義済みの背景レイヤーを登録
    const std = new TileLayer({
      source: new XYZ({ url: this.getMapURL('std', 'png') }),
    });
    std.set('id', 'std');
    const pale = new TileLayer({
      source: new XYZ({ url: this.getMapURL('pale', 'png') }),
    });
    pale.set('id', 'pale');

    this.layers['std'] = std;
    this.layers['pale'] = pale;
  }

  /**
   * 指定したレイヤ情報を取得する
   * @param mapKey
   * @returns {TileLayer}
   */
  getLayer(mapKey: string): TileLayer {
    //変な名前を入れられたときは強制的に国土地理院の標準地図を返すようにする。
    if (!this.getAvailableLayerNames().includes(mapKey)) {
      if (!this.managedLayerId.has('std')) {
        this.managedLayerId.add('std');
      }
      return this.layers['std'];
    } else {
      //managedLayersに指定キーが存在する場合は素直にそのレイヤを返す
      return this.layers[mapKey];
    }
  }

  getAvailableLayerNames(): string[] {
    return Object.keys(this.layers);
  }
  /**
   * 指定キーで背景図切り替え
   * @param mapKey
   * @returns void
   */
  changeBaseMap(mapKey: string): void {
    //mapkeyが存在するか確認する
    if (this.managedLayerId.has(mapKey)) {
      //変更しようとしたレイヤがすでに設定済み。ということはないはず
      console.warn(`arleady set ${mapKey}`);
      return;
    }
    //managedLayerIdから切り替えるキーを削除する
    const id = this.mc.getBaseGroundLayerID();
    if (id) {
      this.managedLayerId.delete(id);
    }

    //新たなキーをmanadedLayerIDに追加
    const layer = this.getLayer(mapKey);
    console.log(layer);
    layer.setZIndex(0);
    this.mc.changeBaseLyaer(layer);
    this.managedLayerId.add(layer.get('id'));
  }
  /**
   * 地図の配信URLを取得する。
   * 国土地理院のもののみ
   * @param pattern 地図種類
   * @param extention 地図ファイルの拡張子
   */
  private getMapURL(pattern: string, extention: string): string {
    //TODO:国土地理院地図のURLを外部定義(DB?)にする。
    return `https://cyberjapandata.gsi.go.jp/xyz/${pattern}/{z}/{x}/{y}.${extention}`;
  }

  add(id: string) {
    //TODO:存在チェック
    this.managedLayerId.add(id);
    this.mc.addLayer(this.getLayer(id));
  }
}

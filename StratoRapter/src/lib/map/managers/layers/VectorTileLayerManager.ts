import VectorTileLayer from 'ol/layer/VectorTile';
import VectorTileSource from 'ol/source/VectorTile';
import MVT from 'ol/format/MVT';
import { Style, Stroke, Fill } from 'ol/style';
import type { MapController } from '../../controllers/MapController';
import type { ILayerManager } from '../../interfaces/IlayerManager';
import type { Layer } from 'ol/layer';

type AddArgs = [string, string?];

//TODO:エラー時はthrowするようにする

/**
 * MVTタイルレイヤ関連の生成, 追加, 破棄を担当
 */
export class VectorTileLayerManager implements ILayerManager<AddArgs> {
  constructor(private mc: MapController) {}
  managedLayerId: Set<string> = new Set<string>();

  handles(layer: Layer): boolean {
    const id = layer.get('id');
    if (this.managedLayerId.has(id)) {
      return true;
    }
    return false;
  }

  removeById(id: string): void {
    if (!this.managedLayerId.has(id)) {
      throw new Error(`layer ${id} is not managed by this manager`);
    }
    this.mc.removeLayerById(id);
    this.managedLayerId.delete(id);
  }

  /**
   * ベクタータイルの設定を作成する
   * @param url 配信URL
   * @param color ストロークカラー
   * @returns {VectorTileLayer}
   */
  createLayer(url: string, color: string = 'blue', id: string): VectorTileLayer {
    const vlayer = new VectorTileLayer({
      source: new VectorTileSource({
        url,
        format: new MVT(),
      }),
      style: new Style({
        stroke: new Stroke({ color, width: 2 }),
        fill: new Fill({ color: `${color}33` }), // 透明度付き
      }),
    });
    vlayer.set('id', id);
    return vlayer;
  }

  add(id: string, ...args: unknown[]): void {
    if (!this.isAddArgs(args)) {
      throw new Error('Invalid arguments');
    }
    const [url, color = 'blue'] = args;
    const layer = this.createLayer(url, color, id);
    this.managedLayerId.add(id);
    this.mc.addLayer(layer);
  }

  private isAddArgs(args: unknown[]): args is [string] | [string, string] {
    return (
      (args.length === 1 && typeof args[0] === 'string') ||
      (args.length === 2 && typeof args[0] === 'string' && typeof args[1] === 'string')
    );
  }
}

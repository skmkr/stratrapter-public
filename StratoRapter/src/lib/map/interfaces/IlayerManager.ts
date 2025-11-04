import type { Layer } from 'ol/layer';

export interface ILayerManager<Targs extends unknown[] = unknown[]> {
  managedLayerId: Set<string>;
  /**
   * このレイヤがこのマネージャで使用できるか。
   * managerの選定で使用する。
   * @param layer
   */
  handles(layer: Layer): boolean;
  /** ID 付きレイヤを追加 */
  add(id: string, ...args: Targs): void;
  /**
   * 指定レイヤIDのレイヤを削除する
   * 基本的にレイヤが見つからないことを想定しない
   * @param id レイヤID
   */
  removeById(id: string): void;
}

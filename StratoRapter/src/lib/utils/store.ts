import { get, writable, derived, type Readable, type Writable } from 'svelte/store';
export interface NamedStrore<T> extends Writable<T> {
  readonly __name: string;
}

export interface NamedReadableStore<T> extends Readable<T> {
  readonly __name: string;
}

/**
 * 名前付きSotreを作成する
 * @param name ストア名
 * @param initial 初期値
 */
export function createNamedStore<T>(name: string, initial: T): NamedStrore<T> {
  const store = writable<T>(initial) as NamedStrore<T>;
  const descriptor: PropertyDescriptor = {
    value: name,
    writable: false,
    enumerable: false,
    configurable: false,
  };
  Object.defineProperty(store, '__name', descriptor);
  return store;
}

/** 名前付き Derived ストア（単一のストアから派生） */
export function createNamedDerivedStore<S, T>(
  name: string,
  store: Readable<S>,
  fn: (value: S, set: (v: T) => void) => void,
  initial: T,
): NamedReadableStore<T> {
  // ★ジェネリクスを渡さずに simply derived(...)
  const ds = derived(store, fn, initial) as NamedReadableStore<T>;
  Object.defineProperty(ds, '__name', {
    value: name,
    writable: false,
    enumerable: false,
    configurable: false,
  });
  return ds;
}

/**
 * Store の値を取得して、もし undefined ならエラーを投げる。
 * @param store Readable<T | undefined> な Svelte store
 * @param name エラー時に表示する名前（オプション）
 * @returns T (undefined ではないことが保証される)
 */
export function getOrThrow<T>(store: Readable<T | undefined>, name?: string): T {
  const value = get(store);
  if (value === undefined) {
    throw new Error(`Store${name ? ` "${name}"` : ''} is undefined`);
  }
  return value;
}

/**
 * 任意の値に対して型ガードをかける。
 * @param v チェックする値
 * @returns v が undefined でない場合 true
 */
export function isDefined<T>(v: T | undefined): v is T {
  return v !== undefined;
}

/**
 * 値を受け取って、undefined ならエラーを投げるアサーション関数。
 * get() だけでなく、普通の変数にも使える。
 * @param v チェックする値
 * @param name エラー時に表示する名前（オプション）
 */
export function assertDefined<T>(v: T | undefined, name?: string): asserts v is T {
  if (v === undefined) {
    throw new Error(`Value${name ? ` "${name}"` : ''} is undefined`);
  }
}

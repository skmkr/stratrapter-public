# Readme

## プロジェクトについて

本プロジェクトは各種省庁から公開されている
地方自治体におけるGISアプリケーション求められる要件を満たし
実際に業務の使用に耐えられる業務用のGISアプリケーションの作成を試みるものです。

ポートフォリオとしてprivateリポジトリで開発しているものをコピーしpublicに公開しています

## プロジェクト説明

本リポジトリ構成は下記となっている

```
./
├── .devcontainers-composes
├── .env
├── .envrc
├── .gitignore
├── .vscode
├── Readme.md
├── StratoRapter
└── StratoRapter-API

```

- StratoRapter
- StratoRapter-API

の2つがアプリケーション。
**StratoRapter**がTauri製アプリケーション  
**StratoRapter-API**がDjango製RESTAPI
となっている。

## 環境構築について

### 前提

- 開発OS:linux
  - 下記導入前提
    - just
    - direnv
    - git
    - Docker
      - Docker compose
- エディタ:vscode
  - 下記拡張機能必須
    - Dev Containers

すべての開発はvscodeのDevcontainerで行うことを想定している.  

---

`.devcontainers-composes`配下に

- StratoRapter
- StratoRapter-API
- 地図配信用webサーバー

の構築, 展開用のファイル群がある。

```
./.devcontainers-composes/
├── API
│   └── .devcontainer
│       ├── Dockerfile
│       ├── devcontainer.json
│       └── docker-compose.yml
├── Front
│   └── .devcontainer
│       ├── .env
│       ├── Dockerfile
│       ├── devcontainer.json
│       └── docker-compose.yml
├── base-compose.yml
└── mapserver
    ├── docker-compose.yml
    └── nginx.conf

```

最初にリポジトリルートで`just create-network`を実行し, 関連コンテナすべてが使用するネットワークを作成する。

地図データ配信用のwebserverを実行するには必要なディレクトリを作成し,リポジトリルートで`just map-up`を実行する。

Stratorapterの開発環境を構築するのは`.devcontainers-composes/Front`をvscodeで開く。  
そうするとdevcontainerで開き直すか聞いてくるのでDevContainerで開く。を選択すると開発コンテナが立ち上がる.  
StratoRapter-APIの開発環境は`.devcontainers-composes/API`であとは同様。

## StratoRapterの機能

現在

- 国土地理院地図タイル表示
- 国土地理院地図タイル切り替え
- mvtタイルレイヤの表示/非表示
  - ライン
  - ポリゴン
- mvtタイルレイヤの地物情報カードの表示

を実装。

## StratoRapterについて


### 1. リポジトリのルート構成

```
StratoRapter
├── README.md
├── eslint.config.js
├── node_modules
├── package.json
├── pnpm-lock.yaml
├── src               # SvelteKit フロントエンド
├── src-tauri         # Rust + Tauri バックエンド
├── static            # 静的アセット (favicon, SVG など)
├── svelte.config.js
├── tsconfig.json
└── vite.config.js
```

- **README.md**: プロジェクト概要、セットアップ手順を記載。
- **eslint.config.js**: フロントエンドのコード整形ルール。
- **node_modules**, **pnpm-lock.yaml**: パッケージ管理。
- **package.json**: フロントエンド依存とスクリプト定義。
- **svelte.config.js**, **vite.config.js**, **tsconfig.json**: ビルド・型定義の設定。

---

### 2. フロントエンド（`src` ディレクトリ）
```
src
├── app.html                 # SvelteKit のエントリ HTML
├── global.css               # グローバルスタイル
├── components               # 画面コンポーネント部品群
│   ├── AttributeTable.svelte
│   ├── BgMapSelector.svelte
│   ├── LayerTree.svelte
│   ├── map.svelte
│   └── sideBar.svelte
├── lib                      # ビジネスロジック／ユーティリティ
│   ├── featureCard          # 属性カード機能モジュール
│   │   ├── core.ts
│   │   └── index.ts
│   └── map                  # 地図操作モジュール
│       ├── core.ts          # マップ初期化＆共通関数
│       ├── event.ts         # マップイベント管理
│       ├── index.ts         # エントリポイント
│       ├── layers           # レイヤー別管理クラス
│       │   ├── BaseLayerManager.ts
│       │   └── VectorTileLayerManager.ts
│       └── layersController.ts  # レイヤー群の一括操作
└── routes                   # SvelteKit ルーティング
    ├── +layout.svelte
    ├── +layout.ts           # レイアウトロジック／データ取得
    ├── +page.svelte         # トップページ UI
    └── feature
        └── +page.svelte     # `/feature` ページ。属性カード用のページ
```

#### フロントエンドのクラス・モジュール構造
- **components/**: UI 単位で再利用可能な Svelte コンポーネント
- **lib/featureCard/**: 各機能をカード形式で表示するロジックと型定義
- **lib/map/**: OpenLayers 等を使った地図描画や操作機能を提供
  - `core.ts`: マップの初期化・設定
  - `event.ts`: ポインタやクリックなどイベント
  - `layers/BaseLayerManager`: ベースマップ管理
  - `layers/VectorTileLayerManager`: MVT タイルレイヤー
  - `layersController.ts`: 複数レイヤーの生成・切り替えを統括
- **routes/**: ページごとのデータ取得・API 呼び出しを含む SvelteKit 用ファイル

各モジュールはバレルパターンを採用している

---

### 3. バックエンド（`src-tauri` ディレクトリ）
```
src-tauri
├── Cargo.toml               # Rust crate & 依存設定
├── Cargo.lock
├── build.rs                  # ビルド時スクリプト
├── tauri.conf.json          # Tauri 設定ファイル
├── capabilities/default.json # Tauri API 権限設定
├── icons/                   # アプリのアイコン
└── src
    ├── main.rs              # アプリ起動／Tauri コマンド登録
    ├── lib.rs               # ライブラリ化のエントリ
    ├── commands.rs          # フロントエンド呼び出し用コマンド実装
    └── state.rs             # アプリ状態管理用モジュール
```

#### バックエンドのクラス・モジュール構造
- **commands.rs**: フロントエンドから呼び出せるビジネスロジック（ファイル I/O、ネイティブ API 連携など）
- **state.rs**: アプリケーション状態を保持・共有するための構造体／メソッド
- **main.rs**: Tauri イベントループ開始、`invoke_handler!` で `commands` モジュールを紐付け
- **lib.rs**: 必要に応じてライブラリとして再利用可能な共通関数・構造体

## 開発時の注意

コミット前に`pnpm run check:all`を実行しsvelte,rustともにフォーマットチェックを行うこと。
修正用のコマンドも各種準備している。

## StratoRapterのデバッグ実行について

`pnpm run tauri dev`でアプリケーションのデバック実行が可能。
実行後`http://{localhost|対象環境のIP}:6080` でnoVNCにアクセスすることで
ブラウザ上で対象コンテナの画面を表示でき, そこでStratoRapterの起動を確認できる。

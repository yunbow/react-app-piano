# ピアノアプリ (TypeScript + React + Storybook)

React 18とTypeScriptで構築されたピアノアプリケーションです。機能別のモジュラーアーキテクチャを採用しています。

## デモプレイ
https://yunbow.github.io/react-app-piano/demo/

## 主要機能

### ピアノ演奏
- 白鍵・黒鍵による音符演奏
- キーボードショートカット対応（A-L, W-E, T-Y, U, O-Pキー）
- マウス・タッチ操作対応
- リアルタイム音響フィードバック

### 自動演奏機能
- 楽曲選択機能（きらきら星、喜びの歌、さくら、エリーゼのために）
- 自動演奏による楽曲再生
- 再生中の音符ハイライト表示

### 操作方法
- **キーボード**: A-L, W-E, T-Y, U, O-P キーで演奏
- **マウス**: ピアノキーをクリックして演奏
- **自動演奏**: 曲を選択して「再生」ボタンをクリック
- **停止**: 「停止」ボタンで自動演奏を停止

## 技術スタック

- **React 18** - UIライブラリ
- **TypeScript** - プログラミング言語
- **Storybook 7** - コンポーネント開発・ドキュメント
- **CSS Modules** - スタイリング
- **Vite** - ビルドツール
- **Web Audio API** - 音声再生

## プロジェクト構造

```
src/
├── features/                   # 機能別モジュール
│   └── piano-game/             # ピアノゲーム機能
│       ├── components/         # 機能専用コンポーネント
│       │   ├── PianoKey/       # ピアノキー
│       │   ├── SongSelector/   # 楽曲選択
│       │   ├── PlaybackControls/ # 再生制御ボタン
│       │   ├── Instructions/   # 操作説明
│       │   ├── ControlPanel/   # コントロールパネル
│       │   └── PianoKeyboard/  # ピアノキーボード
│       ├── PianoGame/          # 機能ルートコンポーネント
│       ├── usePianoGame.ts     # ピアノ演奏ロジック
│       ├── useKeyboardInput.ts # キーボード入力処理
│       └── types.ts            # 機能固有の型定義
├── components/                 # 共通UIコンポーネント
│   ├── Button/                 # 操作ボタン
│   ├── Select/                 # セレクトボックス
│   └── Label/                  # ラベル
├── stories/                    # Storybook用ストーリー
├── Config.ts                   # 設定値・楽曲データ
├── App.tsx                     # メインアプリ
└── main.tsx                    # エントリーポイント
```

## スクリプト

```bash
# セットアップ
npm install

# 開発サーバー起動
npm run dev

# ビルド
npm run build

# プレビュー
npm run preview

# Storybook起動
npm run storybook

# Storybook ビルド
npm run build-storybook
```

## ライセンス

MIT License

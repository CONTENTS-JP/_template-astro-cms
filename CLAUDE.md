# このプロジェクトについて（Claude Code用）

## 技術構成
- フレームワーク: Astro
- CMS: microCMS
- デプロイ: Cloudflare Pages（テスト）/ FTP（本番） ※Pattern A
- フォーム: Formspree
- 認証: Cloudflare Pages Functions によるベーシック認証

## ディレクトリ構成
- `src/pages/` — ページファイル
- `src/components/` — 共通コンポーネント（Header, Footer等）
- `src/layouts/` — レイアウトテンプレート
- `src/lib/microcms.ts` — microCMSクライアント設定
- `src/styles/` — グローバルCSS
- `functions/_middleware.js` — ベーシック認証（Cloudflare Pages）
- `public/` — 静的ファイル（画像等）

## 環境変数（.envに記載）
- `MICROCMS_SERVICE_DOMAIN` — microCMSのサービスドメイン
- `MICROCMS_API_KEY` — microCMSのAPIキー

## よく使うコマンド
- `npm run dev` — 開発サーバー起動
- `npm run build` — ビルド（/distに出力）
- `npm run preview` — ビルド結果をローカルで確認

## 案件固有の情報（コピー先で記入する）
- クライアント名:
- ブレークポイント: 768px（デフォルト）
- フォントファミリー:
- メインカラー:
- Formspreeエンドポイント:
- microCMSのコンテンツAPI名:

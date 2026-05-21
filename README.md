# _template-astro-cms

Astro + microCMS のプロジェクトテンプレート。

## セットアップ

1. このリポジトリをコピー（GitHub Desktop でクローン）
2. `.env.example` を `.env` にコピーして値を入力
3. 依存パッケージをインストール

```bash
npm install
```

4. 開発サーバー起動

```bash
npm run dev
```

## 環境変数

`.env.example` を参照。

## デプロイ

- **テスト**: mainにpush → Cloudflare Pagesが自動デプロイ
- **本番**: `npm run build` 後、`/dist` の中身をFTPでアップ

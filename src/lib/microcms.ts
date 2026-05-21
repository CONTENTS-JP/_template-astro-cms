import { createClient } from "microcms-js-sdk";

if (!import.meta.env.MICROCMS_SERVICE_DOMAIN) {
  throw new Error("MICROCMS_SERVICE_DOMAIN が設定されていません（.envを確認してください）");
}
if (!import.meta.env.MICROCMS_API_KEY) {
  throw new Error("MICROCMS_API_KEY が設定されていません（.envを確認してください）");
}

export const client = createClient({
  serviceDomain: import.meta.env.MICROCMS_SERVICE_DOMAIN,
  apiKey: import.meta.env.MICROCMS_API_KEY,
});

/**
 * 新着情報の型定義
 * microCMS側のフィールド構成に合わせて適宜変更する
 */
export type NewsItem = {
  id: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  title: string;
  body: string;
  category?: { id: string; name: string };
};

/**
 * 新着情報一覧を取得
 */
export async function getNewsList(limit = 10, offset = 0) {
  return client.getList<NewsItem>({
    endpoint: "news", // microCMSのAPIエンドポイント名
    queries: { limit, offset, orders: "-publishedAt" },
  });
}

/**
 * 新着情報の詳細を取得
 */
export async function getNewsDetail(id: string) {
  return client.getListDetail<NewsItem>({
    endpoint: "news",
    contentId: id,
  });
}

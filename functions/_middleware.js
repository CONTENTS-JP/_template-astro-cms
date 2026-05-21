/**
 * Cloudflare Pages Functions — ベーシック認証
 * テスト環境（.pages.dev）へのアクセスをパスワードで保護する
 *
 * ID/パスワードは案件ごとに変更すること
 */
export async function onRequest(context) {
  const { request, next } = context;

  const VALID_USER = "preview";
  const VALID_PASS = "changeme"; // ← 必ず変更する

  const authHeader = request.headers.get("Authorization");

  if (authHeader) {
    const [scheme, encoded] = authHeader.split(" ");
    if (scheme === "Basic") {
      const decoded = atob(encoded);
      const [user, pass] = decoded.split(":");
      if (user === VALID_USER && pass === VALID_PASS) {
        return next();
      }
    }
  }

  return new Response("Unauthorized", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Preview Site"',
    },
  });
}

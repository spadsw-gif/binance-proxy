// Binance Proxy Worker (예시 버전)
export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname + url.search;

    // BINANCE 도메인 자동 선택
    let base = "";
    if (path.startsWith("/fapi/")) base = "https://fapi.binance.com";
    else if (path.startsWith("/api/")) base = "https://api.binance.com";
    else if (path.startsWith("/bapi/")) base = "https://www.binance.com";
    else return new Response("Invalid path", { status: 400 });

    const target = base + path;
    try {
      const res = await fetch(target, {
        headers: {
          "User-Agent": "Mozilla/5.0"
        },
        method: request.method,
        body: request.method === "GET" || request.method === "HEAD" ? null : request.body
      });
      const data = await res.text();
      return new Response(data, {
        status: res.status,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Content-Type": res.headers.get("content-type") || "application/json"
        }
      });
    } catch (err) {
      return new Response("Proxy Error: " + err.message, { status: 502 });
    }
  }
}

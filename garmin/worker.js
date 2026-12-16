/*
 * Převaděč pro appku Trénink → Garmin Connect Personal API.
 *
 * Garmin neposílá CORS hlavičky, takže appka v prohlížeči se na jeho API
 * nedostane přímo. Tenhle Worker jen přepošle dva povolené dotazy (získání
 * tokenu a seznam aktivit) a přidá hlavičky, aby je prohlížeč pustil.
 *
 * Nic neukládá. Tvůj Garmin klíč posílá appka v hlavičce Authorization
 * a Worker ho jen předá Garminu. Pustí jen dotazy z adresy appky.
 */
const APP_ORIGIN = "https://w-bot-vv.github.io";
const GARMIN = "https://personal.connectapi.garmin.com";
const ALLOWED = {
  "/personalapitoken-service/personal-api/personal-api-key/token": "POST",
  "/activitylist-service/activities/search/activities": "GET",
};

export default {
  async fetch(request) {
    const cors = {
      "Access-Control-Allow-Origin": APP_ORIGIN,
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Authorization",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin",
    };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    const url = new URL(request.url);
    const method = ALLOWED[url.pathname];
    if (!method || request.method !== method) return new Response("Not found", { status: 404, headers: cors });
    if (request.headers.get("Origin") !== APP_ORIGIN) return new Response("Forbidden", { status: 403, headers: cors });
    const auth = request.headers.get("Authorization");
    if (!auth) return new Response("Missing Authorization", { status: 401, headers: cors });

    const upstream = await fetch(GARMIN + url.pathname + url.search, {
      method,
      headers: { "Authorization": auth, "Accept": "application/json, text/plain, */*" },
    });
    const headers = new Headers(cors);
    headers.set("Content-Type", upstream.headers.get("Content-Type") || "text/plain");
    headers.set("Cache-Control", "no-store");
    return new Response(await upstream.arrayBuffer(), { status: upstream.status, headers });
  },
};

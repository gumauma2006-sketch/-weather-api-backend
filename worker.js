
export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "https://gumauma2006-sketch.github.io",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method !== "GET") {
      return Response.json(
        { message: "Method not allowed" },
        { status: 405, headers: corsHeaders }
      );
    }

    const url = new URL(request.url);

    if (!["/weather", "/forecast"].includes(url.pathname)) {
      return Response.json(
        { message: "Invalid endpoint" },
        { status: 404, headers: corsHeaders }
      );
    }

    // Rate limiting
    const clientIp = request.headers.get("CF-Connecting-IP") || "unknown";

    const { success } = await env.RATE_LIMITER.limit({
      key: clientIp
    });

    if (!success) {
      return Response.json(
        { message: "Too many requests. Please try again later." },
        {
          status: 429,
          headers: {
            ...corsHeaders,
            "Retry-After": "60"
          }
        }
      );
    }

    const city = url.searchParams.get("city");
    const lat = url.searchParams.get("lat");
    const lon = url.searchParams.get("lon");

    if (!city && !(lat && lon)) {
      return Response.json(
        { message: "Please enter a city or location" },
        { status: 400, headers: corsHeaders }
      );
    }

    if (!env.OPENWEATHER_API_KEY) {
      return Response.json(
        { message: "API key is not configured" },
        { status: 500, headers: corsHeaders }
      );
    }

    const apiUrl = new URL(
      `https://api.openweathermap.org/data/2.5${url.pathname}`
    );

    if (lat && lon) {
      apiUrl.searchParams.set("lat", lat);
      apiUrl.searchParams.set("lon", lon);
    } else {
      apiUrl.searchParams.set("q", city);
    }

    apiUrl.searchParams.set("appid", env.OPENWEATHER_API_KEY);
    apiUrl.searchParams.set("units", "metric");

    try {
      const response = await fetch(apiUrl);
      const data = await response.json();

      return Response.json(data, {
        status: response.status,
        headers: corsHeaders
      });
    } catch (error) {
      return Response.json(
        { message: "Weather service unavailable" },
        { status: 502, headers: corsHeaders }
      );
    }
  }
};

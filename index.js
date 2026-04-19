import { serve } from "https://deno.land/std@0.177.0/http/server.ts";

serve(async (req) => {
  const url = new URL(req.url);
  const targetUrl = url.searchParams.get("url");
  const format = url.searchParams.get("format") || "mp4";

  if (!targetUrl) {
    return new Response(
      JSON.stringify({ error: "URL manquante" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const apiUrl = https://pipedapi.kavin.rocks/streams?url=${encodeURIComponent(targetUrl)};
    const response = await fetch(apiUrl);
    const data = await response.json();

    if (format === "mp4") {
      const video = data.videoStreams?.find(s => s.quality === "720p") || data.videoStreams?.[0];
      if (video) {
        return new Response(
          JSON.stringify({ success: true, downloadUrl: video.url, title: data.title }),
          { headers: { "Content-Type": "application/json" } }
        );
      }
    } else if (format === "mp3") {
      const audio = data.audioStreams?.[0];
      if (audio) {
        return new Response(
          JSON.stringify({ success: true, downloadUrl: audio.url, title: data.title }),
          { headers: { "Content-Type": "application/json" } }
        );
      }
    }
    throw new Error("Aucun stream trouvé");
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Impossible d'extraire la vidéo" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
});

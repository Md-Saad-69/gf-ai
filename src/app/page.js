"use client";

import Script from "next/script";

export default function Home() {
  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center p-5">

      <Script
        src="https://unpkg.com/@elevenlabs/convai-widget-embed"
        strategy="afterInteractive"
      />

      <img
        src="/gf.jpg"
        alt="AI GF"
        className="w-48 h-48 rounded-full border-4 border-pink-500 object-cover"
      />

      <h1 className="text-white text-4xl font-bold mt-5">
        My AI Girlfriend
      </h1>

      <p className="text-pink-300 mt-2 mb-6">
        Talk with her ❤️
      </p>

      <elevenlabs-convai agent-id="agent_4401ksjsshd5fnts1at9s454fq90"></elevenlabs-convai><script src="https://unpkg.com/@elevenlabs/convai-widget-embed" async type="text/javascript"></script>

    </main>
  );
}
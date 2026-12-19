"use client";

import Reveal from "./Reveal";

export default function MomentsSection() {
  return (
    <section className="py-14 md:py-22 bg-cream text-green-900">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-display text-4xl md:text-5xl text-green-800">
            Stories that <span className="italic-accent !text-green-800"> Inspire Us.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <video
            controls
            playsInline
            preload="metadata"
            aria-label="Moments that Move Us video"
            className="w-full aspect-video rounded-[32px] bg-gradient-to-br from-wine via-wine-deep to-[#2f0d17] object-contain"
          >
            <source
              src="/WhatsApp%20Video%202026-12-10%20at%204.50.20%20PM.mp4"
              type="video/mp4"
            />
            Your browser does not support HTML video.
          </video>
        </Reveal>
      </div>
    </section>
  );
}

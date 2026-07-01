import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine } from "@tsparticles/engine";

async function init(engine: Engine) {
  await loadSlim(engine);
}

export function ParticlesField() {
  return (
    <ParticlesProvider init={init}>
      <Particles
        id="tsparticles"
        className="absolute inset-0"
        options={{
          fullScreen: { enable: false },
          background: { color: { value: "transparent" } },
          fpsLimit: 60,
          particles: {
            number: { value: 55, density: { enable: true } },
            color: { value: ["#B58863", "#D3C3B9", "#A79E9C"] },
            links: {
              enable: true,
              distance: 130,
              color: "#B58863",
              opacity: 0.18,
              width: 1,
            },
            move: { enable: true, speed: 0.6, outModes: { default: "bounce" } },
            size: { value: { min: 1, max: 2.5 } },
            opacity: { value: { min: 0.2, max: 0.7 } },
          },
          interactivity: {
            events: { onHover: { enable: true, mode: "grab" } },
            modes: { grab: { distance: 160, links: { opacity: 0.5 } } },
          },
          detectRetina: true,
        }}
      />
    </ParticlesProvider>
  );
}

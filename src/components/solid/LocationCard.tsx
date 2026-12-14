import { createSignal, onMount, onCleanup, createEffect } from "solid-js";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import mapLight from "@/assets/map_light.png";
import mapDark from "@/assets/map_dark.png";

const CHENNAI_CENTER: [number, number] = [80.2707, 13.0827];
const ZOOM_LEVEL = 12;

// OpenFreeMap styles
const MAP_STYLES = {
  light: "https://tiles.openfreemap.org/styles/bright",
  dark: "https://tiles.openfreemap.org/styles/dark",
};

export const LocationCard = () => {
  let mapContainer: HTMLDivElement | undefined;
  let map: maplibregl.Map | undefined;

  const [theme, setTheme] = createSignal("light");
  const [loaded, setLoaded] = createSignal(false);
  const [time, setTime] = createSignal("");

  const updateTime = () =>
    setTime(
      new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        timeZone: "Asia/Kolkata",
      }).format(new Date()),
    );

  onMount(() => {
    // The head script has already resolved the theme onto <html>
    setTheme(
      document.documentElement.classList.contains("dark") ? "dark" : "light",
    );
    updateTime();
    const clock = window.setInterval(updateTime, 30_000);

    // Listen for theme changes
    const handleThemeChange = (event: Event) => {
      const customEvent = event as CustomEvent<{ theme: string }>;
      setTheme(customEvent.detail.theme);
    };

    document.addEventListener("themeChange", handleThemeChange);

    // Initialize MapLibre GL map
    if (mapContainer) {
      map = new maplibregl.Map({
        container: mapContainer,
        style: theme() === "dark" ? MAP_STYLES.dark : MAP_STYLES.light,
        center: CHENNAI_CENTER,
        zoom: ZOOM_LEVEL,
        interactive: false,
        attributionControl: false,
      });
      map.on("load", () => setLoaded(true));

      const markerEl = document.createElement("div");
      markerEl.className = "location-marker";
      markerEl.innerHTML = `
        <div class="marker-ping"></div>
        <div class="marker-dot"></div>
      `;

      new maplibregl.Marker({ element: markerEl })
        .setLngLat(CHENNAI_CENTER)
        .addTo(map);
    }

    onCleanup(() => {
      document.removeEventListener("themeChange", handleThemeChange);
      window.clearInterval(clock);
      if (map) {
        map.remove();
      }
    });
  });

  createEffect(() => {
    const currentTheme = theme();
    if (map) {
      const newStyle =
        currentTheme === "dark" ? MAP_STYLES.dark : MAP_STYLES.light;
      map.setStyle(newStyle);
    }
  });

  return (
    <div class="card !p-0 h-full">
      <div class="relative h-full min-h-[11rem] w-full overflow-hidden">
        {/* Static snapshot shown until (or if) live tiles load */}
        <img
          src={theme() === "dark" ? mapDark.src : mapLight.src}
          alt=""
          aria-hidden="true"
          class="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
          classList={{ "opacity-0": loaded() }}
        />
        <div
          ref={mapContainer}
          class="absolute inset-0 transition-opacity duration-500"
          classList={{ "opacity-0": !loaded() }}
        />
        <div class="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 border border-dashed border-border bg-card/85 px-3 py-1.5 text-xs backdrop-blur-md">
          <span class="flex items-center gap-1.5 second-font font-medium text-foreground">
            <span class="size-1.5 bg-primary" aria-hidden="true" />
            Chennai, India
          </span>
          <span class="font-mono text-muted-foreground">{time()} IST</span>
        </div>
      </div>

      <style>{`
        .location-marker {
          position: relative;
          width: 20px;
          height: 20px;
        }
        
        .marker-dot {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 12px;
          height: 12px;
          background: var(--primary);
          border-radius: 50%;
          border: 2px solid var(--card);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        }
        
        .marker-ping {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 20px;
          height: 20px;
          background: var(--primary);
          border-radius: 50%;
          opacity: 0.4;
          animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        
        @keyframes ping {
          0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.4;
          }
          75%, 100% {
            transform: translate(-50%, -50%) scale(2);
            opacity: 0;
          }
        }

        .maplibregl-canvas {
          border-radius: var(--radius-lg);
        }
        .maplibregl-map { position: absolute; inset: 0; }
      `}</style>
    </div>
  );
};

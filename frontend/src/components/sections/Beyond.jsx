import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { HOBBIES, LOCATION } from "../../data/portfolio";
import useSectionReveal from "../../hooks/useSectionReveal";
import { Lines, SectionLabel } from "../ui/Text";

const LocationMap = lazy(() => import("../LocationMap"));

function useReverseGeocode([lat, lon]) {
  const [text, setText] = useState("Locating…");
  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data) => setText(data?.display_name || "Ludhiana, Punjab, India"))
      .catch((err) => {
        if (err?.name !== "AbortError") setText("Ludhiana, Punjab, India");
      });
    return () => controller.abort();
  }, [lat, lon]);
  return text;
}

export default function Beyond() {
  const root = useRef(null);
  const mapSlot = useRef(null);
  const [showMap, setShowMap] = useState(false);
  const address = useReverseGeocode(LOCATION.coordinates);
  useSectionReveal(root);

  // Only fetch Leaflet + tiles when the map is about to be seen.
  useEffect(() => {
    const el = mapSlot.current;
    if (!("IntersectionObserver" in window)) {
      setShowMap(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowMap(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const [lat, lon] = LOCATION.coordinates;

  return (
    <section ref={root} id="beyond" className="beyond section-y" aria-labelledby="beyond-title">
      <div className="container-x beyond-grid">
        <div className="beyond-copy">
          <SectionLabel index="06">Off the clock</SectionLabel>
          <h2 id="beyond-title" className="display title-lg" data-reveal="lines">
            <Lines lines={["Beyond", <span key="c">the code</span>]} />
          </h2>
          <p className="beyond-lede" data-reveal="fade">
            The things I do when I&apos;m not coding — they keep the ideas coming.
          </p>
          <ul className="hobbies" data-reveal="stagger" aria-label="Hobbies">
            {HOBBIES.map((h) => (
              <li key={h.label} className="hobby">
                <span className="hobby-icon" aria-hidden="true">
                  <h.icon />
                </span>
                {h.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="beacon" data-reveal="fade">
          <div className="beacon-head">
            <div>
              <p className="mono beacon-kicker">
                <span className="status-dot" aria-hidden="true" /> Location beacon
              </p>
              <p className="beacon-address">{address}</p>
            </div>
            <ul className="beacon-hud mono" aria-label="Coordinates">
              <li>Lat {lat}</li>
              <li>Lon {lon}</li>
              <li>Zoom {LOCATION.zoom}</li>
            </ul>
          </div>
          <div ref={mapSlot} className="beacon-map">
            {showMap ? (
              <Suspense fallback={<div className="beacon-placeholder mono">Loading map…</div>}>
                <LocationMap center={LOCATION.coordinates} zoom={LOCATION.zoom} />
              </Suspense>
            ) : (
              <div className="beacon-placeholder mono">Map loads on approach</div>
            )}
            <span className="beacon-corner beacon-corner--tl" aria-hidden="true" />
            <span className="beacon-corner beacon-corner--br" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

import { lazy, Suspense, useState } from "react";
import "./App.css";
import Fallback from "./components/Fallback";
import useReducedMotion from "./hooks/useReducedMotion";

const Scene = lazy(() => import("./components/Scene"));

function App() {
  const [color, setColor] = useState("#8b5cf6");
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  const colors = [
    "#8b5cf6",
    "#06b6d4",
    "#ec4899",
    "#22c55e",
    "#f97316",
  ];

  return (
    <main>
      <section className="hero">
        <div className="content">
          <p className="tag">
            FE-AA2 · FRONTEND AI ENGINEERING
          </p>

          <h1>
            Explore the
            <span> Third Dimension.</span>
          </h1>

          <p className="description">
            An interactive 3D experience built with
            React Three Fiber and Three.js.
          </p>

          <div className="controls">
            <div>
              <p>Change Color</p>

              <div className="color-buttons">
                {colors.map((item) => (
                  <button
                    key={item}
                    className="color-button"
                    style={{ backgroundColor: item }}
                    onClick={() => setColor(item)}
                    aria-label={`Change color to ${item}`}
                  />
                ))}
              </div>
            </div>

            <button
              className="control-button"
              onClick={() =>
                setWireframe(!wireframe)
              }
            >
              {wireframe
                ? "Solid Mode"
                : "Wireframe Mode"}
            </button>

            <button
              className="control-button"
              onClick={() =>
                setAutoRotate(!autoRotate)
              }
            >
              {autoRotate
                ? "Pause Rotation"
                : "Start Rotation"}
            </button>
          </div>
        </div>

        <div className="scene-container">
          {prefersReducedMotion ? (
            <Fallback />
          ) : (
            <Suspense fallback={<Fallback />}>
              <Scene
                color={color}
                autoRotate={autoRotate}
                wireframe={wireframe}
              />
            </Suspense>
          )}
</div>
      </section>
    </main>
  );
}

export default App;
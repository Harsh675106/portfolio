import { lazy, Suspense, useMemo } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import SmoothScrollProvider from "./context/SmoothScrollProvider";
import useMediaQuery, { isLiteDevice } from "./hooks/useMediaQuery";
import Cursor from "./components/layout/Cursor";
import Home from "./pages/Home";

const Owner = lazy(() => import("./pages/Owner"));

export default function App() {
  const desktop = useMediaQuery("(min-width: 1024px)");
  const finePointer = useMediaQuery("(pointer: fine)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const lite = useMemo(isLiteDevice, []);

  // Smooth wheel scrolling and the custom cursor only where they help: desktop mice/trackpads.
  const enhanced = desktop && finePointer && !reduceMotion && !lite;

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <SmoothScrollProvider enabled={enhanced}>
          <BrowserRouter>
            {enhanced && <Cursor />}
            <Routes>
              <Route
                path="/owner"
                element={
                  <Suspense fallback={null}>
                    <Owner />
                  </Suspense>
                }
              />
              <Route path="*" element={<Home />} />
            </Routes>
          </BrowserRouter>
        </SmoothScrollProvider>
      </LazyMotion>
    </MotionConfig>
  );
}

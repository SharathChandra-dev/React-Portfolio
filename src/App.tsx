import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

const PortfolioHome = lazy(() => import("./pages/PortfolioHome"));

export default function App() {
  return (
    <Suspense
      fallback={
        <main className="grid min-h-screen place-items-center bg-portfolio-black text-white">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-sky-400" />
        </main>
      }
    >
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

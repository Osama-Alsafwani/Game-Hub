import { Spinner } from "@chakra-ui/react";
import { JSX, Suspense, lazy } from "react";
import { createBrowserRouter } from "react-router-dom";

const Layout = lazy(() => import("./pages/Layout"));
const HomePage = lazy(() => import("./pages/HomePage"));
const GameDetailPage = lazy(() => import("./pages/GameDetailPage"));
const ErrorPage = lazy(() => import("./pages/ErrorPage"));

const Suspended = (component: JSX.Element) => (
  <Suspense fallback={<Spinner />}>{component}</Suspense>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: Suspended(<Layout />),
    errorElement: Suspended(<ErrorPage />),
    children: [
      { index: true, element: Suspended(<HomePage />) },
      { path: "games/:slug", element: Suspended(<GameDetailPage />) },
    ],
  },
]);

export default router;

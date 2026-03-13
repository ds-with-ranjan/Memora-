import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Layout } from "./components/Layout";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { Contacts } from "./pages/Contacts";
import { Dashboard } from "./pages/Dashboard";
import { HomePage as Home } from "./pages/Home";
import { Medicines } from "./pages/Medicines";
import { Notes } from "./pages/Notes";
import { Reminders } from "./pages/Reminders";

// Root route with auth gate
function Root() {
  const { identity, isInitializing } = useInternetIdentity();

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-2xl text-muted-foreground">Loading Memora...</p>
        </div>
      </div>
    );
  }

  if (!identity) {
    // Show the home/landing page with sign-in CTA for unauthenticated users
    return <Home isPreAuth />;
  }

  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}

// Route tree
const rootRoute = createRootRoute({ component: Root });

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/home",
  component: Home,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Dashboard,
});

const remindersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reminders",
  component: Reminders,
});

const medicinesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/medicines",
  component: Medicines,
});

const contactsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contacts",
  component: Contacts,
});

const notesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notes",
  component: Notes,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  indexRoute,
  remindersRoute,
  medicinesRoute,
  contactsRoute,
  notesRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster richColors position="top-center" />
    </>
  );
}

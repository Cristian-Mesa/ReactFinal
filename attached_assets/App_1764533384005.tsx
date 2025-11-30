import AuthPage from "@/pages/auth";
import Dashboard from "@/pages/dashboard";
import Gallery from "@/pages/gallery";
import EarthPage from "@/pages/earth";
import AdminPanel from "@/pages/admin";
import Profile from "@/pages/profile";
import NotFound from "@/pages/not-found";
import { AppLayout } from "@/components/layout/app-layout";
import { Switch, Route, Redirect } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { useAuth } from "@/lib/auth-store";
import { useEffect } from "react";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { user } = useAuth();

  if (!user) return <Redirect to="/auth" />;

  return (
    <AppLayout>
      <Component />
    </AppLayout>
  );
}

function Router() {
  const { user, checkAuth } = useAuth();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <Switch>
      <Route path="/auth">
        {user ? <Redirect to="/" /> : <AuthPage />}
      </Route>

      <Route path="/">
        {user ? (
          <AppLayout>
            <Dashboard />
          </AppLayout>
        ) : (
          <Redirect to="/auth" />
        )}
      </Route>

      <Route path="/gallery">
        {user ? (
          <AppLayout>
            <Gallery />
          </AppLayout>
        ) : (
          <Redirect to="/auth" />
        )}
      </Route>

      <Route path="/earth">
        {user ? (
          <AppLayout>
            <EarthPage />
          </AppLayout>
        ) : (
          <Redirect to="/auth" />
        )}
      </Route>

      <Route path="/profile">
        {user ? (
          <AppLayout>
            <Profile />
          </AppLayout>
        ) : (
          <Redirect to="/auth" />
        )}
      </Route>

      <Route path="/admin">
        {user?.role === "admin" ? (
          <AppLayout>
            <AdminPanel />
          </AppLayout>
        ) : user ? (
          <Redirect to="/" />
        ) : (
          <Redirect to="/auth" />
        )}
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;

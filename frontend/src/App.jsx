import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { AuthProvider } from "./context/AuthContext";

import ErrorBoundary from "./components/ErrorBoundary";
import Loading from "./components/Loading";
import PlatformLayout from "./components/PlatformLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";

// Each page is loaded when it is opened, so a client website never waits
// for the code of the builder
const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Examples = lazy(() => import("./pages/Examples"));
const ExampleSite = lazy(() => import("./pages/ExampleSite"));
const Pricing = lazy(() => import("./pages/Pricing"));

const DashboardLayout = lazy(() =>
  import("./components/dashboard/DashboardLayout"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Websites = lazy(() => import("./pages/Websites"));
const WebsiteDetails = lazy(() => import("./pages/WebsiteDetails"));
const Billing = lazy(() => import("./pages/Billing"));
const Settings = lazy(() => import("./pages/Settings"));
const HelpCentre = lazy(() => import("./pages/HelpCentre"));
const BusinessForm = lazy(() => import("./pages/BusinessForm"));
const Templates = lazy(() => import("./pages/Templates"));

const PublicWebsite = lazy(() => import("./pages/public/PublicWebsite"));

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollToTop />

        <ErrorBoundary>
          <Suspense fallback={<Loading />}>
            <Routes>
              {/* Client websites and examples stand alone, without our menu */}
              <Route path="/site/:slug" element={<PublicWebsite />} />
              <Route
                path="/examples/:industry/:tier"
                element={<ExampleSite />}
              />

              <Route
                element={
                  <ProtectedRoute>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/websites" element={<Websites />} />
                <Route path="/websites/:id" element={<WebsiteDetails />} />
                <Route path="/billing" element={<Billing />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/help" element={<HelpCentre />} />
                <Route path="/business-form" element={<BusinessForm />} />
                <Route path="/templates" element={<Templates />} />
              </Route>

              <Route element={<PlatformLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/examples" element={<Examples />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </ErrorBoundary>

        <ToastContainer position="top-center" autoClose={2500} limit={2} />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

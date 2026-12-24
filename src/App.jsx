import { lazy, Suspense } from "react";
import {
    BrowserRouter,
    Route,
    Routes
} from "react-router-dom";
import AuthProvider, { useAuth } from "./context/AuthContext";
import ErrorBoundary from "./components/common/ErrorBoundary";
import ProtectedRoute from "./components/common/ProtectedRoute";
import { ROUTES } from "./constants/appConstants";

/* Route-level code splitting: AuthPage JS only downloads when needed */
const AuthPage = lazy(() => import("./pages/AuthPage"));

/* Temporary home screen just to verify login & logout work before we build DashboardPage */
function TempHome() {

    const { user, signOut } = useAuth();

    return (
        <div className="min-h-screen bg-slate-950 p-8 text-slate-100">
            <h1 className="text-2xl font-bold">Welcome to PrepPulse</h1>
            <p className="mt-2 text-slate-400">
                Signed in as: {user.email}
            </p>
            <button
                className="mt-4 rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
                type="button"
                onClick={signOut}
            >
                Sign Out
            </button>
        </div>
    );
}

function App() {

    const fallbackUi = (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-300">
            Loading...
        </div>
    );

    return (
        <ErrorBoundary>
            <AuthProvider>
                <BrowserRouter>
                    <Suspense fallback={fallbackUi}>
                        <Routes>
                            <Route
                                path={ROUTES.AUTH}
                                element={<AuthPage />}
                            />
                            <Route
                                path={ROUTES.HOME}
                                element={
                                    <ProtectedRoute>
                                        <TempHome />
                                    </ProtectedRoute>
                                }
                            />
                        </Routes>
                    </Suspense>
                </BrowserRouter>
            </AuthProvider>
        </ErrorBoundary>
    );
}

export default App;
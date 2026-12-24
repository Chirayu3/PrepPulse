import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ROUTES } from "../../constants/appConstants";

/* Wrapper / Guard component: blocks unauthenticated users from private pages */
function ProtectedRoute(props) {

    const { children } = props;

    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-300">
                Loading session...
            </div>
        );
    }

    if (!user) {
        return (
            <Navigate
                to={ROUTES.AUTH}
                replace
            />
        );
    }

    return children;
}

export default ProtectedRoute;
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PublicRoute = () => {
    const { user, isAuthenticated } = useAuth();

    if (isAuthenticated) {
        if (user.role === "recruiter") {
            return <Navigate to="/recruiter/dashboard" replace />;
        }

        if (user.role === "job_seeker") {
            return <Navigate to="/seeker/dashboard" replace />;
        }

        return <Navigate to="/unauthorized" replace />;
    }

    return <Outlet />;
};

export default PublicRoute;
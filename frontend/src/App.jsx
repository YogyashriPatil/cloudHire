import { Routes, Route, Link } from "react-router-dom";

import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";

import DashboardLayout from "./layouts/DashboardLayout";

import Home from "./pages/public/Home";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";
import SeekerDashboard from "./pages/seeker/Dashboard";
import PublicJobs from "./pages/public/Jobs";
import SeekerJobs from "./pages/seeker/Jobs";
import SeekerProfile from "./pages/seeker/Profile";
import SeekerApplications from "./pages/seeker/Applications";
import SeekerSavedJobs from "./pages/seeker/SavedJobs";
import SeekerNotifications from "./pages/seeker/Notifications";
import RecruiterDashboard from "./pages/recruiter/Dashboard";
import RecruiterCompanies from "./pages/recruiter/Companies";
import RecruiterManageJobs from "./pages/recruiter/ManageJobs";
import RecruiterCandidates from "./pages/recruiter/Candidates";

const Page = ({ title }) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

        <h1 className="text-3xl font-bold text-slate-900">
            {title}
        </h1>

        <p className="mt-3 text-slate-500">
            This module is under development.
        </p>

    </div>
);

const ErrorPage = ({ title }) => (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white">

        <h1 className="text-4xl font-bold text-indigo-400">
            {title}
        </h1>

        <Link
            to="/"
            className="mt-6 text-indigo-300 hover:underline"
        >
            Back to Home
        </Link>

    </div>
);

function App() {
    return (
        <Routes>

            {/* Public pages */}
            <Route path="/" element={<Home />} />

            <Route
                path="/jobs"
                element={<PublicJobs />}
            />

            {/* Authentication */}
            <Route element={<PublicRoute />}>

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

            </Route>

            {/* Job seeker portal */}
            <Route
                element={
                    <ProtectedRoute allowedRoles={["job_seeker"]} />
                }
            >

                <Route element={<DashboardLayout />}>

                    <Route
                        path="/seeker/dashboard"
                        element={<SeekerDashboard />}
                    />

                    <Route
                        path="/seeker/jobs"
                        element={<SeekerJobs />}
                    />

                    <Route
                        path="/seeker/profile"
                        element={<SeekerProfile />}
                    />

                    <Route
                        path="/seeker/applications"
                        element={<SeekerApplications />}
                    />

                    <Route
                        path="/seeker/saved-jobs"
                        element={<SeekerSavedJobs />}
                    />

                    <Route
                        path="/seeker/notifications"
                        element={<SeekerNotifications />}
                    />

                </Route>

            </Route>

            {/* Recruiter portal */}
            <Route
                element={
                    <ProtectedRoute allowedRoles={["recruiter"]} />
                }
            >

                <Route element={<DashboardLayout />}>

                    <Route
                        path="/recruiter/dashboard"
                        element={<RecruiterDashboard />}
                    />

                    <Route
                        path="/recruiter/companies"
                        element={<RecruiterCompanies />}
                    />

                    <Route
                        path="/recruiter/jobs"
                        element={<RecruiterManageJobs />}
                    />

                    <Route
                        path="/recruiter/candidates"
                        element={<RecruiterCandidates />}
                    />

                </Route>

            </Route>

            {/* Error pages */}
            <Route
                path="/unauthorized"
                element={<ErrorPage title="403 - Unauthorized" />}
            />

            <Route
                path="*"
                element={<ErrorPage title="404 - Page Not Found" />}
            />

        </Routes>
    );
}

export default App;
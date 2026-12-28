import { Routes, Route, Link } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";
import Home from "./pages/public/Home";
const Page = ({ title }) => (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white">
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

            {/* Public routes */}
            <Route path="/" element={<Home />} />

            <Route element={<PublicRoute />}>
                <Route path="/login" element={<Page title="Login" />} />
                <Route path="/register" element={<Page title="Register" />} />
                <Route path="/jobs" element={<Page title="Find Jobs" />} />
            </Route>

            {/* Job seeker routes */}
            <Route
                element={
                    <ProtectedRoute allowedRoles={["job_seeker"]} />
                }
            >
                <Route path="/seeker/dashboard" element={<Page title="Job Seeker Dashboard" />} />
                <Route path="/seeker/jobs" element={<Page title="Find Jobs" />} />
                <Route path="/seeker/profile" element={<Page title="My Profile" />} />
                <Route path="/seeker/applications" element={<Page title="My Applications" />} />
                <Route path="/seeker/saved-jobs" element={<Page title="Saved Jobs" />} />
                <Route path="/seeker/notifications" element={<Page title="Notifications" />} />
            </Route>

            {/* Recruiter routes */}
            <Route
                element={
                    <ProtectedRoute allowedRoles={["recruiter"]} />
                }
            >
                <Route path="/recruiter/dashboard" element={<Page title="Recruiter Dashboard" />} />
                <Route path="/recruiter/companies" element={<Page title="Companies" />} />
                <Route path="/recruiter/jobs" element={<Page title="Manage Jobs" />} />
                <Route path="/recruiter/candidates" element={<Page title="Candidates" />} />
            </Route>

            {/* Error routes */}
            <Route path="/unauthorized" element={<Page title="403 - Unauthorized" />} />
            <Route path="*" element={<Page title="404 - Page Not Found" />} />

        </Routes>
    );
}

export default App;
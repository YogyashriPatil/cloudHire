import { useEffect, useState } from "react";

import {
    UserRound,
    Mail,
    Phone,
    MapPin,
    GraduationCap,
    Code2,
    BriefcaseBusiness,
    Save,
    LoaderCircle
} from "lucide-react";

import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";
import { profileService } from "../../services/profileService";

import Loader from "../../components/common/Loader";
import ResumeUpload from "../../components/dashboard/ResumeUpload";
import ProfileCompletion from "../../components/dashboard/ProfileCompletion";

const initialProfile = {
    phone: "",
    location: "",
    education: "",
    skills: "",
    experience: ""
};

const Profile = () => {

    const { user } = useAuth();

    const [profile, setProfile] = useState({
        ...initialProfile
    });

    const [savedProfile, setSavedProfile] = useState({
        ...initialProfile
    });

    const [resumePath, setResumePath] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const fetchProfile = async () => {

        setLoading(true);
        setError("");

        try {

            const data = await profileService.getProfile();

            const userProfile = data.profile || data;

            const values = {

                phone: userProfile.phone || "",
                location: userProfile.location || "",
                education: userProfile.education || "",
                skills: userProfile.skills || "",
                experience: userProfile.experience || ""

            };

            setProfile(values);
            setSavedProfile(values);

            setResumePath(
                userProfile.resume_url || ""
            );

        } catch (error) {

            if (error.response?.status === 404) {

                setProfile({ ...initialProfile });
                setSavedProfile({ ...initialProfile });
                setResumePath("");

            } else {

                setError(
                    error.response?.data?.message ||
                    "Failed to load profile"
                );

            }

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchProfile();

    }, []);

    const handleChange = (e) => {

        setProfile((previous) => ({

            ...previous,

            [e.target.name]: e.target.value

        }));

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (saving) {
            return;
        }

        const cleanedProfile = Object.fromEntries(

            Object.entries(profile).map(
                ([key, value]) => [key, value.trim()]
            )

        );

        setSaving(true);

        try {

            await profileService.updateProfile(
                cleanedProfile
            );

            setProfile(cleanedProfile);
            setSavedProfile(cleanedProfile);

            toast.success("Profile updated successfully!");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to update profile"
            );

        } finally {

            setSaving(false);

        }

    };

    const initials = user?.name
        ?.trim()
        .split(/\s+/)
        .map((word) => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "U";

    if (loading) {

        return <Loader message="Loading your profile..." />;

    }

    if (error) {

        return (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">

                <p className="text-red-600">
                    {error}
                </p>

                <button
                    onClick={fetchProfile}
                    className="mt-4 rounded-xl bg-indigo-600 px-5 py-3 text-white"
                >
                    Try Again
                </button>

            </div>
        );

    }

    return (
        <div className="space-y-8">

            {/* Page heading */}

            <div>

                <h1 className="text-3xl font-bold">
                    My Profile
                </h1>

                <p className="mt-2 text-slate-500">
                    Manage your professional information and resume.
                </p>

            </div>

            {/* Profile banner */}

            <section className="rounded-3xl bg-linear-to-r from-indigo-600 to-violet-700 p-8 text-white">

                <div className="flex flex-wrap items-center gap-6">

                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white/30 bg-white/20 text-3xl font-bold">

                        {initials}

                    </div>

                    <div>

                        <h2 className="text-3xl font-bold">
                            {user?.name}
                        </h2>

                        <p className="mt-2 break-all text-indigo-100">
                            {user?.email}
                        </p>

                        <span className="mt-3 inline-flex rounded-full bg-white/20 px-4 py-1.5 text-sm">
                            Job Seeker
                        </span>

                    </div>

                </div>

            </section>

            <div className="grid items-start gap-8 xl:grid-cols-[2fr_1fr]">

                {/* Profile form */}

                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

                    <div className="flex items-center gap-3">

                        <UserRound
                            size={25}
                            className="text-indigo-600"
                        />

                        <h2 className="text-xl font-bold">
                            Personal Information
                        </h2>

                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="mt-8 space-y-6"
                    >

                        {/* Account information */}

                        <div className="grid gap-5 md:grid-cols-2">

                            <div>

                                <label className="mb-2 block text-sm font-semibold">
                                    Full Name
                                </label>

                                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-100 px-4">

                                    <UserRound
                                        size={19}
                                        className="text-slate-400"
                                    />

                                    <input
                                        aria-label="Full name"
                                        value={user?.name || ""}
                                        readOnly
                                        className="w-full py-3.5 text-slate-600 outline-none"
                                    />

                                </div>

                            </div>

                            <div>

                                <label className="mb-2 block text-sm font-semibold">
                                    Email Address
                                </label>

                                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-100 px-4">

                                    <Mail
                                        size={19}
                                        className="text-slate-400"
                                    />

                                    <input
                                        aria-label="Email address"
                                        value={user?.email || ""}
                                        readOnly
                                        className="w-full py-3.5 text-slate-600 outline-none"
                                    />

                                </div>

                            </div>

                        </div>

                        {/* Contact information */}

                        <div className="grid gap-5 md:grid-cols-2">

                            <div>

                                <label
                                    htmlFor="phone"
                                    className="mb-2 block text-sm font-semibold"
                                >
                                    Phone Number
                                </label>

                                <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 focus-within:border-indigo-500">

                                    <Phone
                                        size={19}
                                        className="text-slate-400"
                                    />

                                    <input
                                        id="phone"
                                        type="tel"
                                        name="phone"
                                        value={profile.phone}
                                        onChange={handleChange}
                                        placeholder="+91 XXXXX XXXXX"
                                        className="w-full py-3.5 outline-none"
                                    />

                                </div>

                            </div>

                            <div>

                                <label
                                    htmlFor="location"
                                    className="mb-2 block text-sm font-semibold"
                                >
                                    Location
                                </label>

                                <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 focus-within:border-indigo-500">

                                    <MapPin
                                        size={19}
                                        className="text-slate-400"
                                    />

                                    <input
                                        id="location"
                                        name="location"
                                        value={profile.location}
                                        onChange={handleChange}
                                        placeholder="Pune, Maharashtra"
                                        className="w-full py-3.5 outline-none"
                                    />

                                </div>

                            </div>

                        </div>

                        {/* Education */}

                        <div>

                            <label
                                htmlFor="education"
                                className="mb-3 flex items-center gap-2 font-semibold"
                            >

                                <GraduationCap
                                    size={21}
                                    className="text-indigo-600"
                                />

                                Education

                            </label>

                            <textarea
                                id="education"
                                name="education"
                                rows={4}
                                value={profile.education}
                                onChange={handleChange}
                                placeholder="Degree, college, graduation year..."
                                className="w-full resize-y rounded-xl border border-slate-300 p-4 outline-none focus:border-indigo-500"
                            />

                        </div>

                        {/* Technical skills */}

                        <div>

                            <label
                                htmlFor="skills"
                                className="mb-3 flex items-center gap-2 font-semibold"
                            >

                                <Code2
                                    size={21}
                                    className="text-indigo-600"
                                />

                                Technical Skills

                            </label>

                            <textarea
                                id="skills"
                                name="skills"
                                rows={3}
                                value={profile.skills}
                                onChange={handleChange}
                                placeholder="Java, React, Node.js, Docker, SQL..."
                                className="w-full resize-y rounded-xl border border-slate-300 p-4 outline-none focus:border-indigo-500"
                            />

                            <p className="mt-2 text-xs text-slate-500">
                                Separate your skills using commas.
                            </p>

                            <div className="mt-3 flex flex-wrap gap-2">

                                {profile.skills
                                    .split(",")
                                    .map((skill) => skill.trim())
                                    .filter(Boolean)
                                    .map((skill, index) => (

                                        <span
                                            key={`${skill}-${index}`}
                                            className="rounded-lg bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-600"
                                        >
                                            {skill}
                                        </span>

                                    ))}

                            </div>

                        </div>

                        {/* Experience */}

                        <div>

                            <label
                                htmlFor="experience"
                                className="mb-3 flex items-center gap-2 font-semibold"
                            >

                                <BriefcaseBusiness
                                    size={21}
                                    className="text-indigo-600"
                                />

                                Work Experience

                            </label>

                            <textarea
                                id="experience"
                                name="experience"
                                rows={5}
                                value={profile.experience}
                                onChange={handleChange}
                                placeholder="Describe your internships, work experience or mention that you are a fresher..."
                                className="w-full resize-y rounded-xl border border-slate-300 p-4 outline-none focus:border-indigo-500"
                            />

                        </div>

                        <button
                            type="submit"
                            disabled={saving}
                            className="flex items-center justify-center gap-3 rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                        >

                            {saving ? (

                                <LoaderCircle
                                    size={20}
                                    className="animate-spin"
                                />

                            ) : (

                                <Save size={20} />

                            )}

                            {saving ? "Saving..." : "Save Profile"}

                        </button>

                    </form>

                </section>

                {/* Right sidebar */}

                <div className="space-y-6">

                    <ProfileCompletion
                        profile={savedProfile}
                        resumePath={resumePath}
                    />

                    <ResumeUpload
                        resumePath={resumePath}
                        onUploaded={setResumePath}
                    />

                </div>

            </div>

        </div>
    );
};

export default Profile;
import api from "./api";

export const applicationService = {

    // Job seeker applications
    getMyApplications: async () => {

        const response = await api.get(
            "/applications/my-applications"
        );

        return response.data;

    },

    // Submit application
    applyForJob: async (jobId) => {

        const response = await api.post(
            "/applications",
            {
                job_id: jobId
            }
        );

        return response.data;

    },

    // Recruiter applications
    getRecruiterApplications: async () => {

        const response = await api.get(
            "/applications/recruiter"
        );

        return response.data;

    },

    // Update application status
    updateApplicationStatus: async (id, status) => {

        const response = await api.patch(
            `/applications/${id}/status`,
            { status }
        );

        return response.data;

    }

};
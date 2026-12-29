import api from "./api";

export const jobService = {

    // Public job listings
    getJobs: async (filters = {}) => {

        const response = await api.get("/jobs", {
            params: filters
        });

        return response.data;

    },

    // Recruiter job listings
    getMyJobs: async () => {

        const response = await api.get("/jobs/my-jobs");

        return response.data;

    },

    // Create job
    createJob: async (jobData) => {

        const response = await api.post(
            "/jobs",
            jobData
        );

        return response.data;

    },

    // Update job
    updateJob: async (id, jobData) => {

        const response = await api.patch(
            `/jobs/${id}`,
            jobData
        );

        return response.data;

    },

    // Update job status
    updateJobStatus: async (id, status) => {

        const response = await api.patch(
            `/jobs/${id}/status`,
            { status }
        );

        return response.data;

    }

};
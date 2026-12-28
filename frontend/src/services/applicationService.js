import api from "./api";

export const applicationService = {

    getMyApplications: async () => {
        const response = await api.get(
            "/applications/my-applications"
        );

        return response.data;
    },

    applyForJob: async (jobId) => {
        const response = await api.post("/applications", {
            job_id: jobId
        });

        return response.data;
    }

};
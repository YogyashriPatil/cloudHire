import api from "./api";

export const jobService = {

    getJobs: async (filters = {}) => {
        const response = await api.get("/jobs", {
            params: filters
        });

        return response.data;
    }

};
import api from "./api";

export const resumeService = {

    // Job seeker resume upload
    uploadResume: async (file) => {

        const formData = new FormData();

        formData.append("resume", file);

        const response = await api.post(
            "/resumes/upload",
            formData,
            {
                timeout: 60000
            }
        );

        return response.data;

    },

    // Recruiter secure resume access
    getApplicationResume: async (applicationId) => {

        const response = await api.get(
            `/resumes/application/${applicationId}`
        );

        return response.data;

    }

};
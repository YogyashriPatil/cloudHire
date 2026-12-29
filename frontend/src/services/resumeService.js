import api from "./api";

export const resumeService = {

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

    }

};
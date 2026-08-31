import axios from "axios";

const API_URL = "http://localhost:5000/api/users";

const getAuthHeaders = () => {
    const token = localStorage.getItem("token");

    return {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
};


// ==========================================
// GET PROFILE
// ==========================================
export const getProfile = async () => {
    const response = await axios.get(
        `${API_URL}/profile`,
        getAuthHeaders()
    );

    return response.data;
};


// ==========================================
// UPDATE PROFILE
// ==========================================
export const updateProfile = async (profileData) => {
    const response = await axios.put(
        `${API_URL}/profile`,
        profileData,
        getAuthHeaders()
    );

    return response.data;
};


// ==========================================
// UPDATE PROFILE PHOTO
// ==========================================
export const updateProfilePhoto = async (formData) => {
    const token = localStorage.getItem("token");

    const response = await axios.put(
        `${API_URL}/profile/photo`,
        formData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                
            },
        }
    );

    return response.data;
};


// ==========================================
// CHANGE PASSWORD
// ==========================================
export const changePassword = async (passwordData) => {
    const response = await axios.put(
        `${API_URL}/change-password`,
        passwordData,
        getAuthHeaders()
    );

    return response.data;
};
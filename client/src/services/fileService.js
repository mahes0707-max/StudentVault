import axios from "axios";

const API_URL = "http://localhost:5000/api/files";

const getAuthHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const getFiles = async () => {
  const response = await axios.get(
    API_URL,
    getAuthHeaders()
  );

  return response.data;
};

export const uploadFile = async (file, folder = null, onProgress) => {
  const formData = new FormData();

  formData.append("file", file);

  if (folder) {
    formData.append("folder", folder);
  }

  const response = await axios.post(
    API_URL,
    formData,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },

      onUploadProgress: (progressEvent) => {
        if (!progressEvent.total) return;

        const percent = Math.round(
          (progressEvent.loaded * 100) /
          progressEvent.total
        );

        if (onProgress) {
          onProgress(percent);
        }
      },
    }
  );

  return response.data;
};


export const getOpenFileUrl = (id) => {
    return `${API_URL}/${id}/open`;
};

// ==========================================
// CREATE FILE
// ==========================================
export const createFile = async ({
  name,
  type,
  content,
  folder = null,
}) => {
  const response = await axios.post(
    `${API_URL}/create`,
    {
      name,
      fileType: type,
      content,
      folder,
    },
    getAuthHeaders()
  );

  return response.data;
};

// ==========================================
// GET SINGLE FILE
// ==========================================
export const getFileById = async (id) => {
  const response = await axios.get(
    `${API_URL}/${id}`,
    getAuthHeaders()
  );

  return response.data;
};


// ==========================================
// RENAME FILE
// ==========================================
export const renameFile = async (fileId, name) => {
  const response = await axios.put(
    `${API_URL}/${fileId}`,
    {
      name,
    },
    getAuthHeaders()
  );

  return response.data;
};


// ==========================================
// TOGGLE STAR
// ==========================================
export const toggleStarFile = async (id) => {
  const response = await axios.patch(
    `${API_URL}/${id}/star`,
    {},
    getAuthHeaders()
  );

  return response.data;
};


// ==========================================
// MOVE FILE TO TRASH
// ==========================================
export const deleteFile = async (id) => {
  const response = await axios.delete(
    `${API_URL}/${id}`,
    getAuthHeaders()
  );

  return response.data;
};

// ==========================================
// DOWNLOAD FILE
// ==========================================
export const downloadFile = async (id) => {
  const response = await axios.get(
    `${API_URL}/${id}/download`,
    {
      ...getAuthHeaders(),
      responseType: "blob",
    }
  );

  return response.data;
};

// ==========================================
// GET STARRED FILES
// ==========================================
export const getStarredFiles = async () => {
  const response = await axios.get(
    `${API_URL}/starred`,
    getAuthHeaders()
  );

  return response.data;
};

// ==========================================
// VIEW / OPEN FILE
// ==========================================
export const viewFile = async (id) => {
  const response = await axios.get(
    `${API_URL}/${id}/open`,
    {
      ...getAuthHeaders(),
      responseType: "blob",
    }
  );

  return response.data;
};
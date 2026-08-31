import axios from "axios";

const API_URL = "http://localhost:5000/api/folders";

export const createFolder = async (name) => {
  const response = await axios.post(
    API_URL,
    { name },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  return response.data;
};

export const uploadFolder = async (
  folderName,
  files
) => {
  const formData = new FormData();

  formData.append(
    "folderName",
    folderName
  );

  Array.from(files).forEach((file) => {
    formData.append(
      "files",
      file
    );
  });

  const response = await axios.post(
    "http://localhost:5000/api/folders/upload",
    formData,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  return response.data;
};

// ==========================================
// GET STARRED FOLDERS
// ==========================================

export const getStarredFolders = async () => {
  const response = await axios.get(
    `${API_URL}/starred`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  return response.data;
};


// ==========================================
// TOGGLE FOLDER STAR
// ==========================================

export const toggleStarFolder = async (id) => {
  const response = await axios.patch(
    `${API_URL}/${id}/star`,
    {},
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  return response.data;
};
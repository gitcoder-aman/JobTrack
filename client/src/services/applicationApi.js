const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const request = async (path, options = {}) => {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error("Cannot reach the JobTrack API. Check that the server is running.");
  }

  const result = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(result?.message || "The request could not be completed.");
  }

  return result;
};

export const getApplications = async () => {
  const result = await request("/api/applications");
  if (!Array.isArray(result?.data)) {
    throw new Error("The API returned an unexpected applications response.");
  }
  return result.data;
};

const getApplicationResult = (result) => {
  if (!result?.data || typeof result.data !== "object") {
    throw new Error("The API returned an unexpected application response.");
  }
  return result.data;
};

export const createApplication = async (application) =>
  getApplicationResult(
    await request("/api/applications", {
      method: "POST",
      body: JSON.stringify(application),
    }),
  );

export const updateApplication = async (id, application) =>
  getApplicationResult(
    await request(`/api/applications/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(application),
    }),
  );

export const deleteApplication = async (id) =>
  getApplicationResult(
    await request(`/api/applications/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }),
  );

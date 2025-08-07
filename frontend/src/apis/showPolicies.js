import API_BASE_URL from "../config/api";

export const getAllPoliciesApi = async () => {

  try {
    const response = await fetch(`${API_BASE_URL}/dashboard/get-policies`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Policies API error:", data.message);
      throw new Error(data.message || "Failed to fetch policies");
    }

    return data;
  } catch (error) {
    console.error("Error fetching policies:", error);
    throw error;
  }
};
export const getAllPoliciesforadd = async () => {

  try {
    const response = await fetch(`${API_BASE_URL}/dashboard/all-policies`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Policies API error:", data.message);
      throw new Error(data.message || "Failed to fetch policies");
    }

    return data;
  } catch (error) {
    console.error("Error fetching policies:", error);
    throw error;
  }
};

export const updateClaimApi = async (claimId, updates) => {

  try {
    const response = await fetch(`${API_BASE_URL}/admin/update-claim/${claimId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(updates),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update claim");
    }

    return data;
  } catch (error) {
    throw error;
  }
};
export const addClaimApi = async (claimData) => {

  try {
    const {
      policyId,
      claimType,
      amount,
      description,
      status = "Pending",
      createdAt = new Date().toISOString(),
      documents = [],
    } = claimData;

    const formData = new FormData();
    formData.append("policyId", policyId);
    formData.append("claimType", claimType);
    formData.append("amount", amount);
    formData.append("description", description);
    formData.append("status", status);
    formData.append("createdAt", createdAt);

    documents.forEach((file) => {
      formData.append("documents", file); // ✅ supports multiple files
    });

    const response = await fetch(`${API_BASE_URL}/dashboard/add-claim`, {
      method: "POST",
      credentials: "include",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to submit claim");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

export const requestPolicyApi = async(policyId)=>{
  try {
    const response = await fetch(`${API_BASE_URL}/dashboard/req-policy`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ policyId }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to request policy");
    }

    return data;
  } catch (error) {
    // console.error("Error requesting policy:", error);
    throw error;
  }
}
export const getRequestedPoliciesApi = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/requested-policies`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // to send cookies (for auth)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch requested policies");
    }

    return data; // { requests: [...] }
  } catch (error) {
    throw error;
  }
};

export const handlePolicyreq = async ({ requestId, status }) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/admin/requests/${requestId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // send cookies for auth
        body: JSON.stringify({ status }), // "approved" or "rejected"
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update policy request");
    }

    return data; // { success: true, updatedRequest: {...} }
  } catch (error) {
    console.error("Error handling policy request:", error.message);
    throw error;
  }
};
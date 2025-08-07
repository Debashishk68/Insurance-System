import API_BASE_URL from "../config/api";

export const dashboardApi = async () => {
  console.log("Fetching dashboard data...");
  try {
    const response = await fetch(`${API_BASE_URL}/dashboard`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    const data = await response.json();
   
    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch dashboard data");
    }

    return data;
  } catch (error) {
    throw error;
  }
};

export const getAllUsersApi = async () => {
  console.log("Fetching all users...");

  try {
    const response = await fetch(`${API_BASE_URL}/admin/users`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Users API error:", data.message);
      throw new Error(data.message || "Failed to fetch users");
    }

    return data;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};
export const getAllPoliciesApi = async () => {

  try {
    const response = await fetch(`${API_BASE_URL}/admin/policies`, {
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
export const getAllClaimsApi = async () => {
  const response = await fetch(`${API_BASE_URL}/admin/claims`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch claims");
  }

  return data;
};

export const getClaimDetails = async (claimId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/claims/${claimId}`, {
      method: 'GET',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch claim details');
    }

    return data.claim;
  } catch (error) {
    throw error;
  }
};
export const addPolicy = async (policyData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/add-policy`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(policyData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to create policy');
    }

    return data.policy;
  } catch (error) {
    throw error;
  }
};
// api/policies.js
export const updatePolicy = async (id,policyData) => {

  try {
    const response = await fetch(`${API_BASE_URL}/admin/update-policy/${id}`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(policyData)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to update policy');
    }

    return data.policy;
  } catch (error) {
    throw error;
  }
};
export const getPolicyDetails = async (policyId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/policy/${policyId}`, {
      method: 'GET',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch policy details');
    }

    return data.policy;
  } catch (error) {
    throw error;
  }
};

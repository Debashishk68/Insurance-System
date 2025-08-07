import { useQuery } from "@tanstack/react-query";
import {
  dashboardApi,
  getAllClaimsApi,
  getAllPoliciesApi,
  getAllUsersApi,
  getClaimDetails
} from "../apis/dashboardService";

export const useDashboard = () => {
  return useQuery({
    queryFn: dashboardApi,
    queryKey: ["dashboard"],
    onSuccess: (data) => {
      console.log(data);
      localStorage.setItem("name", data.name);
    },
    onError: (error) => {
      console.log(error);
    },
  });
};
export const useUsers = () => {
  return useQuery({
    queryFn: getAllUsersApi,
    queryKey: ["users"],
  });
};
export const useAllPolicies = () => {
  return useQuery({
    queryFn: getAllPoliciesApi,
    queryKey: ["policies"],
  });
};


export const useClaims = () => {
  return useQuery({
    queryKey: ['claims'],
    queryFn: getAllClaimsApi,
  });
};

export const useClaim = (claimId) => {
  return useQuery({
    queryKey: ['claim', claimId],
    queryFn: () => getClaimDetails(claimId),
    enabled: !!claimId, // run only if claimId is defined
  });
};




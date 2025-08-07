import { addPolicy, getPolicyDetails, updatePolicy } from "../apis/dashboardService";
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addClaimApi, getAllPoliciesApi, getAllPoliciesforadd, getRequestedPoliciesApi, handlePolicyreq, requestPolicyApi, updateClaimApi } from "../apis/showPolicies";

export const useAddPolicy = () => {
    return useMutation({
    mutationFn: addPolicy,
    onSuccess: (data) => {
      console.log('Policy created:', data);
      // Optional: toast.success or redirect
    },
    onError: (error) => {
      console.error('Error:', error.message);
      // Optional: toast.error
    }
  });
}

export const useUpdatePolicy = () => {
  return useMutation({
    mutationKey: ['updatePolicy'],
    mutationFn: ({ id, data }) => updatePolicy(id, data),
  });
};
export const usePolicyDetails =(id)=>{
    return useQuery({
        queryKey: ['policyDetails', id],
        queryFn: () => getPolicyDetails(id),
        enabled: !!id
    });
}
export const usePolicies = () => {
  return useQuery({
    queryKey: ['policies'],
    queryFn: () => getAllPoliciesApi(),
  });
};
export const usegetallpolicies = () => {
  return useQuery({
    queryKey: ['allpolicies'],
    queryFn: () => getAllPoliciesforadd(),
  });
};
export const useClaimUpdates = () => {
  return useMutation({
    mutationKey: ['claimUpdates'],
    mutationFn: ({ id, updates }) => updateClaimApi(id, updates),
  });
};
export const useAddClaim = () => {
  return useMutation({
    mutationKey: ["addClaim"],
    mutationFn: (claimData) => addClaimApi(claimData),
  });
}
export const useAddPolicyRequest=()=>{
  return useMutation({
     mutationFn: (policyId) => requestPolicyApi(policyId),
     mutationKey: 'addPolicyRequest',
  })
}
export const useGetRequestedPolicies = () => {
  return useQuery({
    queryKey: ["requestedPolicies"],
    queryFn: getRequestedPoliciesApi,
  });
};
export const useHandlePolicyReq = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: handlePolicyreq,
    onSuccess: () => {
      // Invalidate and refetch the requested policies after approval/rejection
      queryClient.invalidateQueries(["requestedPolicies"]);
    },
    onError: (error) => {
      console.error("Policy request update failed:", error.message);
    },
  });
};

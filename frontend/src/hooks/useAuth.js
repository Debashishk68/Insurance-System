import { useMutation } from "@tanstack/react-query";
import { registerUser, LoginUser, LogoutUser } from "../apis/authService";
// import { useDispatch } from "react-redux";
// import { setName, setProfileImg } from "../features/user/userSlice";

const useRegisterUser = () => {
  return useMutation({
    mutationFn: registerUser,
    mutationKey: ["registerUser"],
    onSuccess: (data) => {
      console.log("Registration successful:", data);
    },
    onError: (error) => {
      console.error("Registration failed:", error);
    },
  });
};

const useLogin = () => {
//   const dispatch = useDispatch();
  return useMutation({
    mutationFn: LoginUser,
    mutationKey: ["loginUser"],
    onSuccess: (data) => {
      console.log("Login successful:", data);
      // dispatch(setName(data.name));
      // dispatch(setProfileImg(data.profilepic));
      localStorage.setItem("userId", data.userId);
      localStorage.setItem("userName", data.name);
    },
    onError: (error) => {
      console.error("Login failed:", error);
    },
  });
};

const useLogout = () => {
  return useMutation({
    mutationFn: LogoutUser,
    mutationKey: ["logoutUser"],
    onSuccess: () => {
      console.log("Logout successful.");
      localStorage.removeItem("userId");
    },
    onError: (error) => {
      console.error("Logout failed:", error);
    },
  });
};

export { useRegisterUser, useLogin, useLogout };

import React from "react";
import facebookIcon from "../assets/Facebook.svg";
import googleIcon from "../assets/Google.svg";
import microsoftIcon from "../assets/Microsoft.svg";

const icons = {
  facebook: facebookIcon,
  google: googleIcon,
  microsoft: microsoftIcon,
};

const texts = {
  facebook: "Facebook",
  google: "Google",
  microsoft: "Microsoft",
};

const SocialButton = ({ provider }) => {
  return (
    <button
      type="button"
      className="flex items-center justify-center space-x-2 p-2 border rounded-md hover:bg-gray-100 transition"
      onClick={() => alert(`Social login: ${provider}`)}
    >
      <img src={icons[provider]} alt={provider} className="h-5 w-5" />
      <span className="text-sm font-medium text-gray-700">{texts[provider]}</span>
    </button>
  );
};

export default SocialButton;

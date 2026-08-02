import React from "react";
import LoginForm from "../../components/auth/LoginForm";

const LoginPage = () => {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center bg-gray-50 py-12 px-4">
      <LoginForm showImage={false} />
    </div>
  );
};

export default LoginPage;

import React from "react";

interface AuthLayoutProps {
  children: React.ReactNode;
}
const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-screen items-center justify-center">
      <div>Logo</div>
      <div>{children}</div>
    </div>
  );
};

export default AuthLayout;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthForm, AuthFormData } from "@/components/AuthForm";

export default function Register() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signup");

  const handleModeChange = (newMode: "signin" | "signup") => {
    setMode(newMode);
    if (newMode === "signin") {
      navigate("/login");
    }
  };

  const handleSubmit = async (data: AuthFormData) => {
    console.log("Register submit:", data);
    // TODO: Implement actual registration
    // For now, simulate success
    setTimeout(() => {
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-background via-background to-blue-50 dark:to-slate-900 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl opacity-30 -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl opacity-30 -ml-32 -mb-32" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8">
        <AuthForm
          mode={mode}
          onModeChange={handleModeChange}
          onSubmit={handleSubmit}
        />
      </div>

      {/* Illustration - Hidden on Mobile */}
      <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 w-80 h-80 opacity-10 pointer-events-none">
        <svg
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Simple video conferencing illustration */}
          <rect x="50" y="50" width="300" height="250" rx="20" fill="currentColor" />
          <circle cx="120" cy="130" r="25" fill="currentColor" />
          <rect x="80" y="180" width="80" height="80" rx="10" fill="currentColor" />
          <circle cx="280" cy="130" r="25" fill="currentColor" />
          <rect x="240" y="180" width="80" height="80" rx="10" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}

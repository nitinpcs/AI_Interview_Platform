import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) {
      if (user) {
        navigate("/dashboard", { replace: true });
      } else {
        navigate("/login", { replace: true });
      }
    }
  }, [user, loading, navigate]);

  return (
    <div className="min-h-screen bg-[#0B0B0C] flex items-center justify-center flex-1">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-t-2 border-primary border-r-2 border-r-transparent animate-spin"></div>
        <p className="font-button text-label-sm uppercase tracking-widest text-on-surface-variant animate-pulse">
          Routing to authorized node...
        </p>
      </div>
    </div>
  );
}

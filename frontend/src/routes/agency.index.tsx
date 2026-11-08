import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/agency/")({
  component: AgencyIndex,
});

function AgencyIndex() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate({ to: "/agency/dashboard", replace: true });
  }, [navigate]);

  return (
    <div className="flex h-48 items-center justify-center">
      <div className="h-7 w-7 animate-spin rounded-full border-4 border-teal-600 border-t-transparent" />
    </div>
  );
}


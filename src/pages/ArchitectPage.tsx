import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { TripPreferences } from "@/types";
import { useApp } from "@/context/AppContext";
import TripArchitectFlow from "@/components/TripArchitectFlow";
import LoadingExperience from "@/components/LoadingExperience";

export default function ArchitectPage() {
  const navigate = useNavigate();
  const { runMatching } = useApp();
  const [loading, setLoading] = useState(false);

  const handleComplete = (prefs: TripPreferences) => {
    runMatching(prefs);
    setLoading(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      {loading ? (
        <LoadingExperience onDone={() => navigate("/results")} />
      ) : (
        <TripArchitectFlow onComplete={handleComplete} />
      )}
    </div>
  );
}

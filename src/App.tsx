import { Routes, Route } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import HomePage from "@/pages/HomePage";
import ArchitectPage from "@/pages/ArchitectPage";
import ResultsPage from "@/pages/ResultsPage";
import ItineraryPage from "@/pages/ItineraryPage";
import PricingPage from "@/pages/PricingPage";
import SavedPlansPage from "@/pages/SavedPlansPage";
import SourcesPage from "@/pages/SourcesPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/plan" element={<ArchitectPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/itinerary/:id" element={<ItineraryPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/saved" element={<SavedPlansPage />} />
        <Route path="/sources" element={<SourcesPage />} />
      </Route>
    </Routes>
  );
}

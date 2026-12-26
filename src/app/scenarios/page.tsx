
"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";

interface Scenario {
  id: string;
  label: string;
  recommended_provider: string;
  created_at: string;
}

export default function SavedScenariosPage() {
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadScenarios() {
    try {
      setLoading(true);
      const response = await fetch("/api/scenarios");
      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Unable to load scenarios.");
      }

      setScenarios(result.data);
      setError("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load scenarios."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadScenarios();
  }, []);

  async function deleteScenario(id: string) {
    if (!window.confirm("Are you sure you want to delete this scenario?")) {
      return;
    }

    try {
      const response = await fetch("/api/scenarios", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Unable to delete scenario.");
      }

      setScenarios((previous) =>
        previous.filter((item) => item.id !== id)
      );
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Unable to delete scenario."
      );
    }
  }

  async function shareScenario(id: string) {
    const link = `${window.location.origin}/scenarios/${id}`;

    try {
      await navigator.clipboard.writeText(link);
      alert("Shareable link copied!");
    } catch {
      window.prompt("Copy this shareable link:", link);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Section 5"
        title="Saved Scenarios"
        description="View, share and manage your saved cloud workload scenarios."
      />

      {loading && <p>Loading saved scenarios...</p>}

      {error && (
        <div className="rounded-xl border p-5 text-red-600">
          {error}
          <button
            onClick={loadScenarios}
            className="ml-3 underline"
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && scenarios.length === 0 && (
        <div className="rounded-xl border p-8 text-center">
          <h2 className="text-lg font-semibold">
            No saved scenarios yet
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Save a workload from Cost Comparison to see it here.
          </p>
        </div>
      )}

      {!loading && !error && scenarios.length > 0 && (
        <div className="space-y-4">
          {scenarios.map((scenario) => (
            <div
              key={scenario.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-5"
            >
              <div>
                <h2 className="font-semibold">{scenario.label}</h2>
                <p className="text-sm text-gray-500">
                  Recommended: {scenario.recommended_provider}
                </p>
                <p className="text-xs text-gray-400">
                  {new Date(scenario.created_at).toLocaleString()}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => shareScenario(scenario.id)}
                  className="rounded-lg border px-4 py-2 text-sm hover:bg-blue-50"
                >
                  Share
                </button>

                <button
                  onClick={() => deleteScenario(scenario.id)}
                  className="rounded-lg border px-4 py-2 text-sm hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

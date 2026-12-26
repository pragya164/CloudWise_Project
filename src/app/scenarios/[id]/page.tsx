
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";

interface Scenario {
  id: string;
  label: string;
  workload: Record<string, unknown>;
  estimates: unknown;
  recommended_provider: string;
  created_at: string;
}

function SharedScenarioContent() {
  const params = useParams();
  const id = params.id as string;

  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchScenario() {
      try {
        const response = await fetch(`/api/scenarios/${id}`);
        const result = await response.json();

        if (!response.ok || !result.ok) {
          throw new Error(result.error || "Scenario not found.");
        }

        setScenario(result.data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load scenario."
        );
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchScenario();
  }, [id]);

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Shared Scenario"
        title="Scenario Details"
        description="View this saved cloud workload scenario using its unique link."
      />

      {loading && <p>Loading scenario...</p>}

      {error && (
        <div className="rounded-xl border p-6 text-red-600">
          {error}
        </div>
      )}

      {scenario && (
        <div className="space-y-5 rounded-xl border p-6">
          <div>
            <h2 className="text-xl font-semibold">{scenario.label}</h2>
            <p className="mt-2 text-sm text-gray-500">
              Scenario ID: {scenario.id}
            </p>
            <p className="text-sm text-gray-500">
              Created: {new Date(scenario.created_at).toLocaleString()}
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Recommended Cloud Model</h3>
            <p>{scenario.recommended_provider}</p>
          </div>

          <div>
            <h3 className="mb-2 font-semibold">Workload Details</h3>
            <pre className="overflow-x-auto rounded-lg bg-gray-100 p-4 text-sm text-gray-800">
              {JSON.stringify(scenario.workload, null, 2)}
            </pre>
          </div>

          <div>
            <h3 className="mb-2 font-semibold">Cost Estimates</h3>
            <pre className="overflow-x-auto rounded-lg bg-gray-100 p-4 text-sm text-gray-800">
              {JSON.stringify(scenario.estimates, null, 2)}
            </pre>
          </div>

          <button
            onClick={() => navigator.clipboard.writeText(window.location.href)}
            className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50"
          >
            Copy Shareable Link
          </button>
        </div>
      )}
    </div>
  );
}

export default function SharedScenarioPage() {
  return (
    <Suspense fallback={<p>Loading scenario page...</p>}>
      <SharedScenarioContent />
    </Suspense>
  );
}

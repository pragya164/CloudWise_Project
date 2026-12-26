
"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";

interface Estimate {
  provider: string;
  monthlyTotalInr: number;
  recommendedService: string;
}

interface Scenario {
  id: string;
  label: string;
  workload: Record<string, unknown>;
  estimates: Estimate[];
  recommended_provider: string;
  created_at: string;
}

const providerNames: Record<string, string> = {
  "on-demand-iaas": "On-Demand IaaS",
  "reserved-iaas": "Reserved IaaS",
  paas: "PaaS",
  saas: "SaaS",
  "on-premise": "On-Premise",
};

const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function ScenarioComparisonPage() {
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadScenarios() {
      try {
        setLoading(true);

        const response = await fetch("/api/scenarios");
        const result = await response.json();

        if (!response.ok || !result.ok) {
          throw new Error(
            result.error || "Unable to load saved scenarios."
          );
        }

        const data: Scenario[] = result.data || [];

        setScenarios(data);
        setSelectedIds(data.slice(0, 2).map((item) => item.id));
        setError("");
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load saved scenarios."
        );
      } finally {
        setLoading(false);
      }
    }

    loadScenarios();
  }, []);

  const selectedScenarios = scenarios.filter((scenario) =>
    selectedIds.includes(scenario.id)
  );

  function toggleScenario(id: string) {
    setSelectedIds((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id);
      }

      if (current.length >= 2) {
        return current;
      }

      return [...current, id];
    });
  }

  function getRecommendedCost(scenario: Scenario) {
    const recommended = scenario.estimates?.find(
      (item) => item.provider === scenario.recommended_provider
    );

    return recommended?.monthlyTotalInr ?? null;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Section 6"
        title="Scenario Comparison"
        description="Compare two saved workload scenarios side by side."
      />

      <section className="rounded-2xl border border-slate-700 bg-[#0c162d] p-5">
        <h2 className="text-lg font-semibold text-white">
          Select Scenarios
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Select up to two scenarios to compare.
        </p>

        {loading && (
          <p className="mt-4 text-sm text-slate-300">
            Loading scenarios from database...
          </p>
        )}

        {!loading && error && (
          <p className="mt-4 text-sm text-amber-300">
            {error}
          </p>
        )}

        {!loading && !error && scenarios.length === 0 && (
          <p className="mt-4 text-sm text-amber-300">
            No saved scenarios found. Save a scenario from Cost Comparison first.
          </p>
        )}

        {!loading && !error && scenarios.length > 0 && (
          <div className="mt-4 space-y-3">
            {scenarios.map((scenario) => (
              <label
                key={scenario.id}
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-700 p-3 text-slate-200"
              >
                <input
                  type="checkbox"
                  checked={selectedIds.includes(scenario.id)}
                  disabled={
                    !selectedIds.includes(scenario.id) &&
                    selectedIds.length >= 2
                  }
                  onChange={() => toggleScenario(scenario.id)}
                  className="h-4 w-4 accent-indigo-500"
                />

                <span>
                  <span className="block font-medium">
                    {scenario.label}
                  </span>

                  <span className="text-xs text-slate-400">
                    {providerNames[scenario.recommended_provider] ||
                      scenario.recommended_provider}
                  </span>
                </span>
              </label>
            ))}
          </div>
        )}
      </section>

      {!loading && selectedScenarios.length > 0 && (
        <section className="overflow-x-auto rounded-2xl border border-slate-700 bg-[#0c162d] p-5">
          <h2 className="mb-4 text-lg font-semibold text-white">
            Comparison Results
          </h2>

          <table className="w-full min-w-[500px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-700 text-slate-400">
                <th className="p-3">Details</th>

                {selectedScenarios.map((scenario) => (
                  <th key={scenario.id} className="p-3">
                    {scenario.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="text-slate-200">
              <tr className="border-b border-slate-800">
                <td className="p-3 font-medium">
                  Recommended Provider
                </td>

                {selectedScenarios.map((scenario) => (
                  <td key={scenario.id} className="p-3">
                    {providerNames[scenario.recommended_provider] ||
                      scenario.recommended_provider}
                  </td>
                ))}
              </tr>

              <tr className="border-b border-slate-800">
                <td className="p-3 font-medium">Monthly Cost</td>

                {selectedScenarios.map((scenario) => {
                  const cost = getRecommendedCost(scenario);

                  return (
                    <td
                      key={scenario.id}
                      className="p-3 font-semibold text-emerald-300"
                    >
                      {cost !== null
                        ? formatINR(cost)
                        : "Not available"}
                    </td>
                  );
                })}
              </tr>

              <tr className="border-b border-slate-800">
                <td className="p-3 font-medium">Storage (GB)</td>

                {selectedScenarios.map((scenario) => (
                  <td key={scenario.id} className="p-3">
                    {String(
                      scenario.workload?.storageGb ?? "Not available"
                    )}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-medium">Saved On</td>

                {selectedScenarios.map((scenario) => (
                  <td key={scenario.id} className="p-3">
                    {new Date(scenario.created_at).toLocaleString()}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>

          {selectedScenarios.length === 2 && (
            <div className="mt-5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-4">
              <h3 className="font-semibold text-white">
                Monthly Cost Difference
              </h3>

              <p className="mt-2 text-sm text-slate-300">
                {getRecommendedCost(selectedScenarios[0]) !== null &&
                getRecommendedCost(selectedScenarios[1]) !== null
                  ? formatINR(
                      Math.abs(
                        getRecommendedCost(selectedScenarios[0])! -
                          getRecommendedCost(selectedScenarios[1])!
                      )
                    )
                  : "Not available"}
              </p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

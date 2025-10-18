import { useEffect, useState } from "react";
import { DemoResponse, PingResponse } from "@shared/api";

export default function Index() {
  const [demoMessage, setDemoMessage] = useState<string>("");
  const [pingStatus, setPingStatus] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [demoRes, pingRes] = await Promise.all([
          fetch("/api/demo"),
          fetch("/api/ping"),
        ]);

        const demoData: DemoResponse = await demoRes.json();
        const pingData: PingResponse = await pingRes.json();

        setDemoMessage(demoData.message);
        setPingStatus(pingData.status);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Fusion Starter
        </h1>

        {loading && (
          <p className="text-gray-600 text-center">Loading...</p>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded p-4 text-red-700 mb-4">
            <p className="font-semibold">Error</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="space-y-4">
            <div className="bg-blue-50 rounded p-4">
              <p className="text-sm font-semibold text-gray-700 mb-1">
                Demo Endpoint:
              </p>
              <p className="text-gray-800">{demoMessage}</p>
            </div>

            <div className="bg-green-50 rounded p-4">
              <p className="text-sm font-semibold text-gray-700 mb-1">
                Ping Status:
              </p>
              <p className="text-gray-800 capitalize">{pingStatus}</p>
            </div>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            React + Express + TypeScript
          </p>
        </div>
      </div>
    </div>
  );
}

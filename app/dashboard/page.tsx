import Link from "next/link";
import { readFile } from "fs/promises";
import { join } from "path";

interface Case {
  id: string;
  title: string;
  targets: {
    TR: number;
    TE: number;
    FlipAngle: number;
  };
  weights: {
    TR: number;
    TE: number;
    FlipAngle: number;
  };
  difficulty: "Easy" | "Medium" | "Hard";
  bodyRegion: string;
}

const difficultyColors = {
  Easy: "bg-green-100 text-green-800 border-green-200",
  Medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Hard: "bg-red-100 text-red-800 border-red-200",
};

async function getCases(): Promise<Case[]> {
  try {
    const filePath = join(process.cwd(), "public", "cases.json");
    const fileContents = await readFile(filePath, "utf8");
    return JSON.parse(fileContents);
  } catch (error) {
    console.error("Error loading cases:", error);
    return [];
  }
}

export default async function DashboardPage() {
  const cases = await getCases();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            MRI Simulator Dashboard
          </h1>
          <p className="text-lg text-gray-600">
            Select a case to practice MRI parameter optimization
          </p>
        </div>

        {/* Cases Grid */}
        {cases.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cases.map((caseItem) => (
              <div
                key={caseItem.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-200 hover:border-teslamr-blue"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900 flex-1">
                    {caseItem.title}
                  </h3>
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full border ${
                      difficultyColors[caseItem.difficulty]
                    }`}
                  >
                    {caseItem.difficulty}
                  </span>
                </div>

                {/* Body Region */}
                <div className="mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-md bg-blue-50 text-blue-700 text-sm font-medium">
                    <svg
                      className="w-4 h-4 mr-1.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                    {caseItem.bodyRegion}
                  </span>
                </div>

                {/* Target Parameters */}
                <div className="mb-5 p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-2">
                    Target Parameters
                  </p>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div>
                      <p className="text-gray-500 text-xs">TR</p>
                      <p className="font-semibold text-gray-900">
                        {caseItem.targets.TR}ms
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs">TE</p>
                      <p className="font-semibold text-gray-900">
                        {caseItem.targets.TE}ms
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs">Flip</p>
                      <p className="font-semibold text-gray-900">
                        {caseItem.targets.FlipAngle}°
                      </p>
                    </div>
                  </div>
                </div>

                {/* Launch Button */}
                <Link
                  href={`/simulator?caseId=${caseItem.id}`}
                  className="block w-full text-center bg-teslamr-blue text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-600 transition-colors"
                >
                  Launch Simulator →
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No cases available</p>
          </div>
        )}

        {/* Statistics */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-teslamr-blue mb-2">
              {cases.length}
            </div>
            <div className="text-gray-600">Available Cases</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-teslamr-blue mb-2">
              {new Set(cases.map((c) => c.bodyRegion)).size}
            </div>
            <div className="text-gray-600">Body Regions</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-teslamr-blue mb-2">∞</div>
            <div className="text-gray-600">Parameter Combinations</div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">
            💡 Getting Started
          </h3>
          <ul className="space-y-2 text-blue-800">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                Each case has target parameters - try to match them as closely as
                possible
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                Use the parameter sliders to adjust TR, TE, and Flip Angle values
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                Your score is calculated based on how close you get to the targets
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Start with Easy cases to learn the basics</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

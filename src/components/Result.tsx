import { useLocation, useNavigate } from "react-router-dom";

type Analysis = {
  matchScore?: number;
  matchedSkills?: string[];
  missingSkills?: string[];
  missingKeywords?: string[];
  summary?: string;
  suggestions?: string[];
};

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const analysis = location.state?.analysis as Analysis | undefined;

  // Safety check: if user goes directly to /result without analyzing, send them back home
  if (!analysis) {
    return (
      <div className="min-h-screen bg-black p-10 text-center text-white">
        <h2 className="text-xl">No analysis found.</h2>
        <button onClick={() => navigate("/")} className="mt-4 text-cyan-400 underline">
          Go back to Home
        </button>
      </div>
    );
  }

  const user = {
    name: "Shreyash Gore",
    role: "Full Stack Developer",
    score: analysis.matchScore ?? 0,
  };

  const matchedSkills = analysis.matchedSkills ?? [];
  const missingSkills = analysis.missingSkills ?? analysis.missingKeywords ?? [];
  const suggestions = analysis.suggestions ?? [];
  const matchScore = analysis.matchScore ?? 0;
  const summary =
    analysis.summary ??
    "Your resume has been compared with the job description. Review the matched skills, missing skills, and suggestions below to improve your fit.";

  const progress = [
    { label: "Job Match", value: matchScore },
    { label: "Matched Skills", value: matchedSkills.length ? Math.min(matchedSkills.length * 20, 100) : 0 },
    { label: "Missing Gaps", value: missingSkills.length ? Math.max(100 - missingSkills.length * 15, 20) : 100 },
    { label: "Resume Score", value: user.score },
  ];

  return (
    <div className="min-h-screen bg-black p-6 text-white md:p-10">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-cyan-300">Analysis Results</p>
          <h1 className="text-3xl font-bold">AI Resume Dashboard</h1>
          <p className="text-gray-400">Resume vs Job Description Analysis</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3 backdrop-blur">
          <p className="text-sm text-gray-400">Overall Resume Score</p>
          <p className="text-3xl font-bold text-green-400">{user.score}/100</p>
        </div>
      </div>

      <div className="mb-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="mb-2 text-xl font-semibold">User Profile</h2>
          <p className="text-gray-300">{user.name}</p>
          <p className="text-sm text-gray-400">{user.role}</p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:col-span-2">
          <h2 className="mb-4 text-xl font-semibold">Resume vs Job Description</h2>

          <div className="mb-4">
            <p className="mb-2 text-sm text-gray-400">Match Score</p>
            <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-400"
                style={{ width: `${matchScore}%` }}
              />
            </div>
            <p className="mt-1 text-right text-sm text-gray-300">{matchScore}% Match</p>
          </div>

          <div className="grid gap-4 text-sm md:grid-cols-2">
            <div>
              <h3 className="mb-2 font-semibold text-green-400">Matched Skills</h3>
              {matchedSkills.length ? (
                <ul className="space-y-1 text-gray-300">
                  {matchedSkills.map((skill, i) => (
                    <li key={i}>+ {skill}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-400">Matched skills will appear here when the analysis returns them.</p>
              )}
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-red-400">Missing Skills</h3>
              {missingSkills.length ? (
                <ul className="space-y-1 text-gray-300">
                  {missingSkills.map((skill, i) => (
                    <li key={i}>- {skill}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-400">No major missing skills were found.</p>
              )}
            </div>
          </div>

          <p className="mt-4 text-sm text-gray-400">{summary}</p>
        </div>
      </div>

      <div className="mb-10 grid gap-4 md:grid-cols-4">
        {progress.map((item) => (
          <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm text-gray-400">{item.label}</p>
              <p className="font-semibold text-white">{item.value}%</p>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-cyan-400" style={{ width: `${item.value}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="mb-10">
        <h2 className="mb-4 text-2xl font-semibold">AI Suggestions</h2>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          {suggestions.length ? (
            <ul className="space-y-3 text-gray-300">
              {suggestions.map((suggestion, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-cyan-400">-</span>
                  <span>{suggestion}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-400">No suggestions were returned for this analysis.</p>
          )}
        </div>
      </div>

      <button onClick={() => navigate("/")} className="rounded bg-white px-6 py-2 font-medium text-black">
        Analyze Another Resume
      </button>
    </div>
  );
};

export default Result;

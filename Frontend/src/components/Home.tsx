import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Resumepick from "./Resumepick";

const Home = () => {
  const [jobDescription, setJobDescription] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

  const handleAnalyze = async () => {
    if (!resumeFile || !jobDescription) {
      alert("Please upload a resume and paste the job description.");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("resume", resumeFile);
    formData.append("jobDescription", jobDescription);

    try {
      const response = await fetch(`${apiBaseUrl}/analyze`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      
      navigate("/result", { state: { analysis: data.analysis } });
    } catch (error) {
      console.error("Error:", error);
      alert("Analysis failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black px-5 py-8 text-white md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-cyan-300">AI Resume Analyzer</p>
            <h1 className="mt-2 max-w-2xl text-4xl font-bold leading-tight md:text-5xl">
              Match your resume with the right job description.
            </h1>
            <p className="mt-3 max-w-2xl text-base text-gray-400">
              Upload your resume, paste the role requirements, and get a focused match report with missing skills and next steps.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-center">
            <div>
              <p className="text-2xl font-bold text-white">0</p>
              <p className="text-xs text-gray-500">Setup</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-cyan-300">1</p>
              <p className="text-xs text-gray-500">Analyze</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-300">2</p>
              <p className="text-xs text-gray-500">Improve</p>
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col gap-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold">Resume File</h2>
                  <p className="mt-1 text-sm text-gray-400">Add the resume you want to compare.</p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-gray-300">
                  Required
                </span>
              </div>
              <Resumepick onFileSelect={(file) => setResumeFile(file)} />
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <h2 className="text-xl font-semibold">What you will see</h2>
              <div className="mt-5 space-y-4">
                {["Resume match percentage", "Matched and missing skills", "Personalized AI suggestions"].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="h-2.5 w-2.5 rounded-full bg-cyan-300" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold">Job Description</h2>
                <p className="mt-1 text-sm text-gray-400">Paste the full role description for a sharper match.</p>
              </div>
              <span className="text-sm text-gray-500">{jobDescription.length} chars</span>
            </div>

            <textarea
              placeholder="Paste job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="h-80 w-full resize-none rounded-2xl border border-white/10 bg-black/40 p-4 text-base leading-7 text-gray-100 outline-none transition placeholder:text-gray-600 focus:border-cyan-300/60 focus:ring-4 focus:ring-cyan-300/10"
            />

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-gray-500">
                {resumeFile ? "Resume is ready." : "Upload a resume to continue."}
              </p>
              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="rounded-xl bg-cyan-300 px-6 py-3 font-semibold text-black transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Analyzing..." : "Show Results"}
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Home;

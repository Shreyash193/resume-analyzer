import type { ChangeEvent } from "react";
import { useRef, useState } from "react";

type ResumepickProps = {
  onFileSelect: (file: File) => void;
};

const Resumepick = ({ onFileSelect }: ResumepickProps) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [fileName, setFileName] = useState("");

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      onFileSelect(file);
      console.log("File ready to upload:", file);
    }

    // Reset the input value so the same file can be selected again if needed
    e.target.value = "";
  };

  return (
    <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-5">
      <div className="flex flex-col items-center justify-center gap-3 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-xl text-cyan-300">
          ^
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Upload Resume</h2>
          <p className="mt-1 text-sm text-gray-400">PDF, DOC, or DOCX accepted</p>
        </div>

        <button
          type="button"
          onClick={handleClick}
          className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-cyan-100"
        >
          Choose File
        </button>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept=".pdf,.doc,.docx"
        />

        {fileName && (
          <p className="max-w-full truncate rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1 text-sm font-medium text-green-300">
            Selected: <span>{fileName}</span>
          </p>
        )}
      </div>
    </div>
  );
};

export default Resumepick;

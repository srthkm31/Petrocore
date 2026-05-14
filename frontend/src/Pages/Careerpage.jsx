import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, X, CheckCircle } from "lucide-react";
import Navbar from "../Components/Navbar";
import axios from "axios";

const Careerpage = () => {
  const [file, setFile] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    setStatusMessage("");
    setFile(acceptedFiles[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
    },
    multiple: false,
  });

  const removeFile = (e) => {
    e.stopPropagation();
    setStatusMessage("");
    setFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file || isSubmitting) return;

    try {
      setIsSubmitting(true);

      const formData = new FormData();
      formData.append("resume", file);

      const res = await axios.post(
        "http://localhost:3000/api/resume",
        formData,
      );

      setStatusMessage(res.data.message);
      setFile(null);
    } catch (error) {
      setStatusMessage("Failed to submit resume. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[80vh] bg-white font-['Satoshi'] flex flex-col items-center justify-center">
      <Navbar />

      <div className="max-w-xl text-center mb-8 pt-15 px-6">
        <h1 className="text-5xl font-black text-black tracking-tighter mb-3">
          Join the Team
        </h1>
        <p className="text-zinc-500 text-md">
          We’re seeking dedicated professionals with passion for engineering,
          drilling, and operational excellence in the oil & gas industry. Share
          your CV with us.Our team will reach out to you shorlty.
        </p>
        <p className="text-black text-md pt-5">
          Facing issues submitting your CV ? Email it directly to{" "}
          <span className="font-bold">hr@petrocore.in</span>
        </p>
      </div>

      <div className="w-full max-w-md">
        <div
          {...getRootProps()}
          className={`relative border-2 border-dashed rounded-2xl p-8 transition-all duration-300 cursor-pointer flex flex-col items-center justify-center
            ${
              isDragActive
                ? "border-blue-600 bg-blue-50/50 scale-[1.01]"
                : "border-zinc-200 bg-zinc-50 hover:border-zinc-300 hover:bg-zinc-100/50"
            }`}
        >
          <input {...getInputProps()} />

          {!file ? (
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-white border border-zinc-200 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                <Upload className="text-zinc-400" size={24} />
              </div>
              <h3 className="text-xl font-bold text-black mb-1">
                {isDragActive ? "Drop your PDF here" : "Upload your Resume"}
              </h3>
              <p className="text-zinc-400 text-sm mb-6 font-medium">
                Drag & drop or click to browse (PDF, DOC, DOCX only)
              </p>
              <button className="bg-black text-white px-8 py-3 rounded-full text-sm font-black hover:bg-zinc-800 transition-all">
                Select File
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center w-full">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-xl flex items-center justify-center mb-3 shadow-lg shadow-blue-200">
                <FileText size={24} />
              </div>
              <p className="text-black font-bold text-lg mb-1 truncate max-w-[200px]">
                {file.name}
              </p>
              <div className="flex items-center gap-2 text-blue-600 mb-6">
                <CheckCircle size={14} strokeWidth={3} />
                <span className="text-sm font-black tracking-wide">
                  Document Attached
                </span>
              </div>
              <button
                onClick={removeFile}
                className=" text-red-500 flex items-center gap-2 text-sm font-bold"
              >
                <X size={14} /> Remove File
              </button>
            </div>
          )}
        </div>

        <button
          onClick={handleSubmit}
          disabled={!file || isSubmitting}
          className={`w-full mt-6 py-4 rounded-xl font-black transition-all duration-300 shadow-lg
            ${
              file && !isSubmitting
                ? "bg-black text-white hover:bg-blue-600 shadow-zinc-200"
                : "bg-zinc-100 text-zinc-400 cursor-not-allowed shadow-none"
            }`}
        >
          {isSubmitting ? "Submitting..." : "Submit Application"}
        </button>

        {statusMessage && (
          <p className="text-center text-sm mt-4 text-emerald-600 font-medium">
            {statusMessage}
          </p>
        )}
      </div>
    </div>
  );
};

export default Careerpage;

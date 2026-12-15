"use client";

import { useState, useRef } from "react";
import { Upload } from "lucide-react";

interface EmployeeRegistrationProps {
  onNext: () => void;
}

export default function EmployeeRegistration({
  onNext,
}: EmployeeRegistrationProps) {
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);

  const formRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState("");

  const validate = () => {
    const root = formRef.current;
    if (!root) return false;
    const fields = Array.from(
      root.querySelectorAll<HTMLInputElement>(
        'input[type="text"], input[type="email"], input[type="tel"]'
      )
    ).filter((i) => !i.placeholder.includes("OTP"));
    if (fields.some((i) => !i.value.trim())) {
      setError("Please fill in all the details before submitting.");
      return false;
    }
    const email = root.querySelector<HTMLInputElement>('input[type="email"]');
    if (email && !email.checkValidity()) {
      setError("Please enter a valid email address.");
      return false;
    }
    const phone = root.querySelector<HTMLInputElement>('input[type="tel"]');
    if (phone && phone.value.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return false;
    }
    const file = root.querySelector<HTMLInputElement>('input[type="file"]');
    if (file && !file.files?.length) {
      setError("Please upload your resume.");
      return false;
    }
    setError("");
    return true;
  };

  const reset = () => {
    const root = formRef.current;
    if (!root) return;
    root.querySelectorAll<HTMLInputElement>("input").forEach((i) => {
      if (i.type === "radio") i.checked = false;
      else i.value = "";
    });
    setError("");
  };

  return (
    <div className="text-white" ref={formRef}>
      <h1 className="text-3xl font-semibold text-center mb-8">
        Employee Registration
      </h1>

      <div className="space-y-6">
        {/* Name Fields */}
        <div>
          <label className="block mb-2">Name</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First Name"
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Email Field */}
        <div>
          <label className="block mb-2">Email</label>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter Email"
              className="flex-1 bg-[#333333] rounded-l px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              className="bg-[#333333] rounded-r px-4 py-3 text-white hover:bg-[#444444]"
              onClick={() => setEmailOtpSent(true)}
            >
              Get OTP
            </button>
          </div>
          {emailOtpSent && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="Enter OTP"
                className="w-40 bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label className="block mb-2">Phone</label>
          <div className="flex">
            <input
              type="tel"
              placeholder="Enter Phone No."
              className="flex-1 bg-[#333333] rounded-l px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              className="bg-[#333333] rounded-r px-4 py-3 text-white hover:bg-[#444444]"
              onClick={() => setPhoneOtpSent(true)}
            >
              Get OTP
            </button>
          </div>
          {phoneOtpSent && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="Enter OTP"
                className="w-40 bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Upload Resume */}
        <div>
          <label className="block mb-2">Upload Resume</label>
          <label className="w-full bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] flex items-center cursor-pointer">
            <Upload className="w-5 h-5 mr-2" />
            <span>Upload your Resume</span>
            <input type="file" className="hidden" accept=".pdf,.doc,.docx" />
          </label>
        </div>

        {error && <p className="text-center text-red-300">{error}</p>}

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={() => validate() && onNext()}
            className="px-10 py-2 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90"
          >
            Submit
          </button>
          <button onClick={reset} className="px-10 py-2 rounded bg-[#333333] text-white hover:bg-[#444444]">
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
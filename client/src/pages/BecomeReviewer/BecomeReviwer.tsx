import React, { useState } from "react";
import {
  CheckCircle,
  User,
  Briefcase,
  Globe,
  Pencil,
  Layers,
  FileText,
  Upload,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import type { FormDataType, ErrorType } from "./types";

import PersonalInfo from "./Components/PersonalInfo";
import ProfessionalInfo from "./Components/ProfessionalInfo";
import OnlinePresence from "./Components/OnlinePresence";
import Motivation from "./Components/Motivation";
import AdditionalInfo from "./Components/AdditionalInfo";
import FileUploads from "./Components/FileUploads";
import SubmitButtons from "./Components/SubmitButtons";
import DomainSkills from "./Components/DomainSkills";

const BecomeReviewer: React.FC = () => {
  const [formData, setFormData] = useState<FormDataType>({
    full_name: "",
    email: "",
    phone: "",
    linkedin_url: "",
    portfolio_url: "",
    education: "",
    experience_years: "",
    field: "",
    current_role: "",
    company_name: "",
    domains: [],
    skills: [],
    motivation: "",
    additional_info: "",
    education_certificate_file: null,
    resume_file: null,
    experience_certificate_file: null,
  });

  const [errors, setErrors] = useState<ErrorType>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [step, setStep] = useState(0);

  const steps = [
    "Personal Info",
    "Professional Info",
    "Online Presence",
    "Motivation",
    "Domains & Skills",
    "Additional Info",
    "File Uploads",
    "Submit",
  ];

  const stepIcons = [
    User,
    Briefcase,
    Globe,
    Pencil,
    Layers,
    FileText,
    Upload,
    CheckCircle,
  ];

  const validateStep = () => {
    const e: any = {};

    if (step === 0) {
      if (!formData.full_name.trim()) {
        e.full_name = "Full Name is required";
      }

      if (!formData.email.trim()) {
        e.email = "Email is required";
      }

      if (!formData.phone.trim()) {
        e.phone = "Phone is required";
      }
    }

    if (step === 1) {
      if (!formData.education.trim()) {
        e.education = "Education is required";
      }

      if (!formData.experience_years.trim()) {
        e.experience_years = "Experience is required";
      }

      if (!formData.field.trim()) {
        e.field = "Field is required";
      }
    }

    if (step === 3) {
      if (!formData.motivation.trim()) {
        e.motivation = "Motivation is required";
      }
    }

    if (step === 4) {
      if (!formData.domains.length) {
        e.domains = "Select at least one domain";
      }

      if (!formData.skills.length) {
        e.skills = "Select at least one skill";
      }
    }

    if (step === 6) {
      if (!formData.resume_file) {
        e.resume_file = "Resume is required";
      }
    }

    setErrors(e);

    return Object.keys(e).length === 0;
  };

  const forms = [
    <PersonalInfo
      key="personal"
      formData={formData}
      setFormData={setFormData}
      errors={errors}
      setErrors={setErrors}
    />,

    <ProfessionalInfo
      key="professional"
      formData={formData}
      setFormData={setFormData}
      errors={errors}
      setErrors={setErrors}
    />,

    <OnlinePresence
      key="online"
      formData={formData}
      setFormData={setFormData}
    />,

    <Motivation
      key="motivation"
      formData={formData}
      setFormData={setFormData}
      errors={errors}
    />,

    <DomainSkills
      key="skills"
      formData={formData}
      setFormData={setFormData}
      errors={errors}
    />,

    <AdditionalInfo
      key="additional"
      formData={formData}
      setFormData={setFormData}
    />,

    <FileUploads
      key="files"
      formData={formData}
      setFormData={setFormData}
      errors={errors}
    />,

    <SubmitButtons
      key="submit"
      formData={formData}
      setFormData={setFormData}
      errors={errors}
      setErrors={setErrors}
      submitted={submitted}
      setSubmitted={setSubmitted}
      currentStep={step}
      setCurrentStep={setStep}
    />,
  ];

  const goNext = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const goBack = () => {
    setStep((prev) => prev - 1);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-[#020B17] px-4 py-8 md:px-8">
      <div className="mx-auto w-full max-w-[1150px] rounded-2xl border border-[#1D3A5C] bg-[0020B17] px-5 py-8 shadow-2xl md:px-10 md:py-10">

        {/* ================= TITLE ================= */}

        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            Become a{" "}
            <span className="text-[#4D9CFF]">
              Reviewer
            </span>
          </h1>
        </div>

        {/* ================= STEPPER ================= */}

        <div className="mb-8 overflow-x-auto pb-2">
          <div className="flex min-w-[900px] items-start justify-between rounded-2xl border border-[#1D3A5C] bg-[#020B17] px-6 py-5">

            {steps.map((label, index) => {
              const Icon = stepIcons[index];

              const isActive = step === index;
              const isCompleted = index < step;

              return (
                <React.Fragment key={label}>

                  {/* Step */}
                  <div className="flex min-w-[105px] flex-1 items-center justify-center">

                    <div
                      className={`
                        relative flex min-h-[105px] w-[125px]
                        flex-col items-center justify-center
                        rounded-xl
                        border
                        transition-all duration-300
                        ${
                          isActive
                            ? "border-[#087CFF] bg-[#062B55] shadow-[0_0_25px_rgba(8,124,255,0.12)]"
                            : "border-transparent bg-transparent"
                        }
                      `}
                    >

                      {/* Step Number */}
                      <span
                        className={`
                          absolute right-3 top-2 text-[11px]
                          ${
                            isActive
                              ? "text-[#4D9CFF]"
                              : isCompleted
                              ? "text-[#4D9CFF]"
                              : "text-[#526A84]"
                          }
                        `}
                      >
                        {index + 1}
                      </span>

                      {/* Icon */}
                      <div
                        className={`
                          flex h-12 w-12 items-center justify-center
                          rounded-full border
                          transition-all duration-300
                          ${
                            isActive
                              ? "border-[#087CFF] bg-[#087CFF] text-white shadow-[0_0_18px_rgba(8,124,255,0.35)]"
                              : isCompleted
                              ? "border-[#087CFF] bg-[#062B55] text-[#4D9CFF]"
                              : "border-[#526A84] bg-transparent text-[#8799AD]"
                          }
                        `}
                      >
                        <Icon size={21} strokeWidth={1.8} />
                      </div>

                      {/* Label */}
                      <span
                        className={`
                          mt-3 text-center text-xs font-medium
                          ${
                            isActive
                              ? "text-white"
                              : isCompleted
                              ? "text-[#A9C9EB]"
                              : "text-[#71869F]"
                          }
                        `}
                      >
                        {label}
                      </span>
                    </div>
                  </div>

                  {/* Connecting Line */}
                  {index < steps.length - 1 && (
                    <div
                      className={`
                        mt-[52px]
                        h-[1px]
                        min-w-[25px]
                        flex-1
                        transition-all duration-500
                        ${
                          index < step
                            ? "bg-[#087CFF]"
                            : "bg-[#29435F]"
                        }
                      `}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* ================= CURRENT STEP ================= */}

        <div className="mb-6 flex items-center gap-2 text-sm text-[#71869F]">
          <span>Step {step + 1}</span>
          <span>/</span>
          <span>{steps.length}</span>
          <span className="mx-1">•</span>
          <span className="text-[#A9C9EB]">
            {steps[step]}
          </span>
        </div>

        {/* ================= FORM CONTENT ================= */}

        <div className="fade-in">
          {forms[step]}
        </div>

        {/* ================= NAVIGATION ================= */}

        {!submitted && (
          <div className="mt-7 flex items-center justify-between">

            {/* Back */}
            <div>
              {step > 0 && step < 7 && (
                <button
                  type="button"
                  onClick={goBack}
                  className="
                    flex h-12 items-center gap-2
                    rounded-lg
                    border border-[#29435F]
                    bg-[#07182B]
                    px-5
                    text-sm
                    font-medium
                    text-[#A9C9EB]
                    transition
                    hover:border-[#087CFF]
                    hover:text-white
                    active:scale-[0.98]
                  "
                >
                  <ArrowLeft size={18} />
                  Back
                </button>
              )}
            </div>

            {/* Next */}
            <div>
              {step < forms.length - 1 && (
                <button
                  type="button"
                  onClick={goNext}
                  className="
                    flex h-12 items-center gap-4
                    rounded-lg
                    bg-[#087CFF]
                    px-7
                    text-sm
                    font-medium
                    text-white
                    shadow-lg
                    shadow-[#087CFF]/10
                    transition
                    hover:bg-[#006FE6]
                    active:scale-[0.98]
                  "
                >
                  Next
                  <ArrowRight size={19} />
                </button>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default BecomeReviewer;
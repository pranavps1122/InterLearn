import React, { useState } from "react";
import {
  CheckCircle2,
  Send,
  ArrowLeft,
  FileCheck2,
  User,
  Briefcase,
  Layers,
} from "lucide-react";
import type { SectionProps, ErrorType } from "../types";
import { submitReviewerApplication } from "../../../services/reviewer.service";
import { toast } from "react-toastify";

interface SubmitProps extends SectionProps {
  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>;
  submitted: boolean;
  setSubmitted: React.Dispatch<React.SetStateAction<boolean>>;
  currentStep: number;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
}

const SubmitButtons: React.FC<SubmitProps> = ({
  formData,
  setErrors,
  submitted,
  setSubmitted,
  currentStep,
  setCurrentStep,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: ErrorType = {};

    if (!formData.full_name.trim()) {
      newErrors.full_name = "Full Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    if (!formData.experience_years.trim()) {
      newErrors.experience_years = "Experience years is required";
    }

    if (!formData.field.trim()) {
      newErrors.field = "Field is required";
    }

    if (!formData.current_role.trim()) {
      newErrors.current_role = "Current role is required";
    }

    if (!formData.motivation.trim()) {
      newErrors.motivation = "Motivation is required";
    }

    if (!formData.resume_file) {
      newErrors.resume_file = "Resume is required";
    }

    if (!formData.skills.length) {
      newErrors.skills = "At least one skill is required";
    }

    if (!formData.domains.length) {
      newErrors.domains = "At least one domain is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const fd = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        if (
          key !== "skills" &&
          key !== "domains" &&
          key !== "resume_file" &&
          key !== "education_certificate_file" &&
          key !== "experience_certificate_file"
        ) {
          fd.append(key, value as any);
        }
      });

      formData.skills.forEach((skill: any) => {
        fd.append("skills", JSON.stringify(skill));
      });

      formData.domains.forEach((domain: string) => {
        fd.append("domains", domain);
      });

      if (formData.resume_file) {
        fd.append("resume_file", formData.resume_file);
      }

      if (formData.education_certificate_file) {
        fd.append(
          "education_certificate_file",
          formData.education_certificate_file
        );
      }

      if (formData.experience_certificate_file) {
        fd.append(
          "experience_certificate_file",
          formData.experience_certificate_file
        );
      }

      const res = await submitReviewerApplication(fd);

      if (!res.success) {
        toast.error(res.message);
        setIsSubmitting(false);
        return;
      }

      toast.success("Application submitted successfully!");

      setSubmitted(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      setTimeout(() => {
        window.location.reload();
      }, 12000);
    } catch (error: any) {
      toast.error(
        error.message || "Server error. Try again later."
      );

      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full rounded-2xl border border-[#1D3A5C] bg-[#0020B17] p-8 md:p-10">

      {!submitted ? (
        <>
          {/* ================= HEADER ================= */}

          <div className="flex items-center gap-4 border-b border-[#087CFF] pb-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#00A8FF] bg-[#062A47]">
              <FileCheck2
                size={24}
                strokeWidth={1.8}
                className="text-[#00A8FF]"
              />
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-white">
                Review & Submit
              </h2>

              <p className="mt-1 text-sm text-[#71869F]">
                Review your application details before submitting.
              </p>
            </div>
          </div>

          {/* ================= REVIEW INFO ================= */}

          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">

            {/* Personal */}

            <div className="rounded-xl border border-[#1D3A5C] bg-[#0020B17] p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#062A47]">
                  <User
                    size={19}
                    className="text-[#4D9CFF]"
                  />
                </div>

                <h3 className="text-sm font-medium text-white">
                  Personal Information
                </h3>
              </div>

              <div className="space-y-2 text-sm">
                <p className="text-[#71869F]">
                  Name
                  <span className="ml-2 text-[#C4D5EA]">
                    {formData.full_name || "Not provided"}
                  </span>
                </p>

                <p className="text-[#71869F]">
                  Email
                  <span className="ml-2 break-all text-[#C4D5EA]">
                    {formData.email || "Not provided"}
                  </span>
                </p>

                <p className="text-[#71869F]">
                  Phone
                  <span className="ml-2 text-[#C4D5EA]">
                    {formData.phone || "Not provided"}
                  </span>
                </p>
              </div>
            </div>

            {/* Professional */}

            <div className="rounded-xl border border-[#1D3A5C] bg-[#0020B17] p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#062A47]">
                  <Briefcase
                    size={19}
                    className="text-[#4D9CFF]"
                  />
                </div>

                <h3 className="text-sm font-medium text-white">
                  Professional
                </h3>
              </div>

              <div className="space-y-2 text-sm">
                <p className="text-[#71869F]">
                  Field
                  <span className="ml-2 text-[#C4D5EA]">
                    {formData.field || "Not provided"}
                  </span>
                </p>

                <p className="text-[#71869F]">
                  Role
                  <span className="ml-2 text-[#C4D5EA]">
                    {formData.current_role || "Not provided"}
                  </span>
                </p>

                <p className="text-[#71869F]">
                  Experience
                  <span className="ml-2 text-[#C4D5EA]">
                    {formData.experience_years || "Not provided"} years
                  </span>
                </p>
              </div>
            </div>

            {/* Domains & Skills */}

            <div className="rounded-xl border border-[#1D3A5C] bg-[#0020B17] p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#062A47]">
                  <Layers
                    size={19}
                    className="text-[#4D9CFF]"
                  />
                </div>

                <h3 className="text-sm font-medium text-white">
                  Expertise
                </h3>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="mb-2 text-xs text-[#60758F]">
                    DOMAINS
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {formData.domains.length > 0 ? (
                      formData.domains.map((domain, index) => (
                        <span
                          key={index}
                          className="
                            rounded-md
                            border border-[#1D4F80]
                            bg-[#062A47]
                            px-2.5
                            py-1
                            text-xs
                            text-[#8FC4FF]
                          "
                        >
                          {domain}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-[#60758F]">
                        None
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs text-[#60758F]">
                    SKILLS
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {formData.skills.length > 0 ? (
                      formData.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="
                            rounded-md
                            border border-[#29435F]
                            bg-[#020C19]
                            px-2.5
                            py-1
                            text-xs
                            text-[#A9C9EB]
                          "
                        >
                          {skill.name} · {skill.level}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-[#60758F]">
                        None
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= DOCUMENT STATUS ================= */}

          <div className="mt-6 rounded-xl border border-[#1D3A5C] bg-[#0020B17] p-5">

            <div className="mb-4 flex items-center gap-3">
              <CheckCircle2
                size={20}
                className="text-[#4ADE80]"
              />

              <h3 className="text-sm font-medium text-white">
                Document Status
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2
                  size={16}
                  className={
                    formData.resume_file
                      ? "text-[#4ADE80]"
                      : "text-[#60758F]"
                  }
                />

                <span className="text-[#A9C9EB]">
                  Resume
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2
                  size={16}
                  className={
                    formData.education_certificate_file
                      ? "text-[#4ADE80]"
                      : "text-[#60758F]"
                  }
                />

                <span className="text-[#A9C9EB]">
                  Education Certificate
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2
                  size={16}
                  className={
                    formData.experience_certificate_file
                      ? "text-[#4ADE80]"
                      : "text-[#60758F]"
                  }
                />

                <span className="text-[#A9C9EB]">
                  Experience Certificate
                </span>
              </div>

            </div>
          </div>

          {/* ================= SUBMIT INFO ================= */}

          <div className="mt-6 rounded-lg border border-[#1D3A5C] bg-[#020C19] px-5 py-4">
            <p className="text-sm leading-6 text-[#71869F]">
              Please make sure all the information provided is accurate.
              Once submitted, your application will be reviewed by the
              InterLearn team.
            </p>
          </div>

          {/* ================= ACTIONS ================= */}

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">

            {/* Back */}

            <button
              type="button"
              onClick={() =>
                setCurrentStep((prev) => prev - 1)
              }
              disabled={isSubmitting}
              className="
                flex h-12
                items-center justify-center gap-2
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
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              <ArrowLeft size={18} />
              Back
            </button>

            {/* Submit */}

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="
                flex h-12
                items-center justify-center gap-3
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
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {isSubmitting ? (
                "Submitting..."
              ) : (
                <>
                  <Send size={18} />
                  Submit Application
                </>
              )}
            </button>

          </div>
        </>
      ) : (
        /* ================= SUCCESS ================= */

        <div className="flex flex-col items-center justify-center py-16 text-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#2D8A52] bg-[#0B2A1A]">
            <CheckCircle2
              size={42}
              strokeWidth={1.7}
              className="text-[#4ADE80]"
            />
          </div>

          <h2 className="mt-6 text-3xl font-semibold text-white">
            Application Submitted
          </h2>

          <p className="mt-3 max-w-lg text-sm leading-6 text-[#71869F]">
            Your reviewer application has been successfully submitted.
            Our team will review your application and get back to you.
          </p>

          <div className="mt-7 rounded-lg border border-[#1D3A5C] bg-[#041225] px-6 py-4">
            <p className="text-sm text-[#A9C9EB]">
              Thank you for your interest in becoming an
              <span className="ml-1 text-[#4D9CFF]">
                InterLearn Reviewer
              </span>.
            </p>
          </div>

        </div>
      )}
    </div>
  );
};

export default SubmitButtons;
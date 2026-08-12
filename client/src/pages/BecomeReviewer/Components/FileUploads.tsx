import React from "react";
import {
  Upload,
  FileText,
  GraduationCap,
  Briefcase,
  CheckCircle2,
} from "lucide-react";
import type { SectionProps } from "../types";

const FileUploads: React.FC<SectionProps> = ({
  formData,
  setFormData,
  errors,
  setErrors,
}) => {
  const handleFile = (
    e: React.ChangeEvent<HTMLInputElement>,
    key: string
  ) => {
    const file = e.target.files?.[0] || null;

    setFormData({
      ...formData,
      [key]: file,
    });

    if (errors && errors[key]) {
      setErrors!({
        ...errors,
        [key]: "",
      });
    }
  };

  return (
    <div className="w-full rounded-2xl border border-[#1D3A5C] bg-[#0020B17] p-8 md:p-10">

      {/* ================= HEADER ================= */}

      <div className="flex items-center gap-4 border-b border-[#087CFF] pb-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#00A8FF] bg-[#062A47]">
          <Upload
            size={24}
            strokeWidth={1.8}
            className="text-[#00A8FF]"
          />
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-white">
            Documents
          </h2>

          <p className="mt-1 text-sm text-[#71869F]">
            Upload the documents required for your reviewer application.
          </p>
        </div>
      </div>

      {/* ================= DOCUMENTS ================= */}

      <div className="mt-9 space-y-5">

        {/* Resume */}

        <div
          className={`
            rounded-xl
            border
            bg-[#0020B17]
            p-5
            transition
            ${
              errors?.resume_file
                ? "border-red-500/60"
                : "border-[#1D3A5C]"
            }
          `}
        >
          <div className="mb-4 flex items-center gap-4">

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0020B17]">
              <FileText
                size={21}
                className="text-[#4D9CFF]"
              />
            </div>

            <div>
              <h3 className="text-sm font-medium text-white">
                Resume / CV
                <span className="ml-1 text-red-400">*</span>
              </h3>

              <p className="mt-1 text-xs text-[#60758F]">
                PDF, DOC or DOCX
              </p>
            </div>
          </div>

          <label
            className="
              flex
              min-h-[110px]
              cursor-pointer
              flex-col
              items-center
              justify-center
              rounded-lg
              border
              border-dashed
              border-[#29435F]
              bg-[#0020B17]
              px-5
              py-6
              text-center
              transition
              hover:border-[#087CFF]
              hover:bg-[#04152A]
            "
          >
            <Upload
              size={22}
              className="mb-2 text-[#60758F]"
            />

            <span className="text-sm text-[#A9C9EB]">
              Click to upload your resume
            </span>

            <span className="mt-1 text-xs text-[#526A84]">
              Maximum file size should be within the allowed limit
            </span>

            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) =>
                handleFile(e, "resume_file")
              }
              className="hidden"
            />
          </label>

          {formData.resume_file && (
            <div className="mt-3 flex items-center gap-2 text-sm text-[#4ADE80]">
              <CheckCircle2 size={16} />
              <span className="truncate">
                {formData.resume_file.name}
              </span>
            </div>
          )}

          {errors?.resume_file && (
            <p className="mt-3 text-sm text-red-400">
              {errors.resume_file}
            </p>
          )}
        </div>

        {/* Education Certificate */}

        <div className="rounded-xl border border-[#1D3A5C] bg-[#0020B17] p-5">

          <div className="mb-4 flex items-center gap-4">

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#062A47]">
              <GraduationCap
                size={21}
                className="text-[#4D9CFF]"
              />
            </div>

            <div>
              <h3 className="text-sm font-medium text-white">
                Education Certificate
              </h3>

              <p className="mt-1 text-xs text-[#60758F]">
                PDF, JPG, JPEG or PNG
              </p>
            </div>

          </div>

          <label
            className="
              flex
              min-h-[110px]
              cursor-pointer
              flex-col
              items-center
              justify-center
              rounded-lg
              border
              border-dashed
              border-[#29435F]
              bg-[#0020B17]
              px-5
              py-6
              text-center
              transition
              hover:border-[#087CFF]
              hover:bg-[#04152A]
            "
          >
            <Upload
              size={22}
              className="mb-2 text-[#60758F]"
            />

            <span className="text-sm text-[#A9C9EB]">
              Click to upload your education certificate
            </span>

            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) =>
                handleFile(
                  e,
                  "education_certificate_file"
                )
              }
              className="hidden"
            />
          </label>

          {formData.education_certificate_file && (
            <div className="mt-3 flex items-center gap-2 text-sm text-[#4ADE80]">
              <CheckCircle2 size={16} />

              <span className="truncate">
                {formData.education_certificate_file.name}
              </span>
            </div>
          )}
        </div>

        {/* Experience Certificate */}

        <div className="rounded-xl border border-[#1D3A5C] bg-[#0020B17] p-5">

          <div className="mb-4 flex items-center gap-4">

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#062A47]">
              <Briefcase
                size={21}
                className="text-[#4D9CFF]"
              />
            </div>

            <div>
              <h3 className="text-sm font-medium text-white">
                Experience Certificate
              </h3>

              <p className="mt-1 text-xs text-[#60758F]">
                PDF, JPG, JPEG or PNG
              </p>
            </div>

          </div>

          <label
            className="
              flex
              min-h-[110px]
              cursor-pointer
              flex-col
              items-center
              justify-center
              rounded-lg
              border
              border-dashed
              border-[#29435F]
              bg-[#0020B17]
              px-5
              py-6
              text-center
              transition
              hover:border-[#087CFF]
              hover:bg-[#04152A]
            "
          >
            <Upload
              size={22}
              className="mb-2 text-[#60758F]"
            />

            <span className="text-sm text-[#A9C9EB]">
              Click to upload your experience certificate
            </span>

            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) =>
                handleFile(
                  e,
                  "experience_certificate_file"
                )
              }
              className="hidden"
            />
          </label>

          {formData.experience_certificate_file && (
            <div className="mt-3 flex items-center gap-2 text-sm text-[#4ADE80]">
              <CheckCircle2 size={16} />

              <span className="truncate">
                {formData.experience_certificate_file.name}
              </span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default FileUploads;
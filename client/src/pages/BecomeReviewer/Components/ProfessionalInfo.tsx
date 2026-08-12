import React from "react";
import { Briefcase } from "lucide-react";
import type { SectionProps } from "../types";

const ProfessionalInfo: React.FC<SectionProps> = ({
  formData,
  setFormData,
  errors,
  setErrors,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (errors && errors[e.target.name]) {
      setErrors!({
        ...errors,
        [e.target.name]: "",
      });
    }
  };

  return (
    <div className="w-full rounded-2xl border border-[#1D3A5C] bg-[#0020B17] p-8 md:p-10">

      {/* Header */}
      <div className="flex items-center gap-4 border-b border-[#087CFF] pb-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#00A8FF] bg-[#062A47]">
          <Briefcase
            size={24}
            strokeWidth={1.8}
            className="text-[#00A8FF]"
          />
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-white">
            Professional Information
          </h2>

          <p className="mt-1 text-sm text-[#71869F]">
            Tell us about your professional background and experience.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="mt-9 grid grid-cols-1 gap-x-7 gap-y-7 md:grid-cols-2">

        {/* Field / Expertise */}
        <div>
          <label
            htmlFor="field"
            className="mb-2 block text-sm font-medium text-[#C4D5EA]"
          >
            FIELD / EXPERTISE{" "}
            <span className="text-red-400">*</span>
          </label>

          <input
            id="field"
            type="text"
            name="field"
            value={formData.field}
            onChange={handleChange}
            placeholder="e.g. Full Stack Development"
            className={`
              h-14
              w-full
              rounded-lg
              border
              bg-[#020C19]
              px-4
              text-sm
              text-white
              outline-none
              transition
              placeholder:text-[#60758F]
              focus:border-[#087CFF]
              focus:ring-2
              focus:ring-[#087CFF]/20
              ${
                errors?.field
                  ? "border-red-500"
                  : "border-[#29435F]"
              }
            `}
          />

          {errors?.field && (
            <p className="mt-2 text-sm text-red-400">
              {errors.field}
            </p>
          )}
        </div>

        {/* Current Role */}
        <div>
          <label
            htmlFor="current_role"
            className="mb-2 block text-sm font-medium text-[#C4D5EA]"
          >
            CURRENT ROLE{" "}
            <span className="text-red-400">*</span>
          </label>

          <input
            id="current_role"
            type="text"
            name="current_role"
            value={formData.current_role}
            onChange={handleChange}
            placeholder="e.g. Senior Software Engineer"
            className={`
              h-14
              w-full
              rounded-lg
              border
              bg-[#020C19]
              px-4
              text-sm
              text-white
              outline-none
              transition
              placeholder:text-[#60758F]
              focus:border-[#087CFF]
              focus:ring-2
              focus:ring-[#087CFF]/20
              ${
                errors?.current_role
                  ? "border-red-500"
                  : "border-[#29435F]"
              }
            `}
          />

          {errors?.current_role && (
            <p className="mt-2 text-sm text-red-400">
              {errors.current_role}
            </p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label
            htmlFor="company_name"
            className="mb-2 block text-sm font-medium text-[#C4D5EA]"
          >
            COMPANY NAME
          </label>

          <input
            id="company_name"
            type="text"
            name="company_name"
            value={formData.company_name}
            onChange={handleChange}
            placeholder="Enter your company name"
            className="
              h-14
              w-full
              rounded-lg
              border border-[#29435F]
              bg-[#020C19]
              px-4
              text-sm
              text-white
              outline-none
              transition
              placeholder:text-[#60758F]
              focus:border-[#087CFF]
              focus:ring-2
              focus:ring-[#087CFF]/20
            "
          />
        </div>

        {/* Education */}
        <div>
          <label
            htmlFor="education"
            className="mb-2 block text-sm font-medium text-[#C4D5EA]"
          >
            EDUCATION
          </label>

          <input
            id="education"
            type="text"
            name="education"
            value={formData.education}
            onChange={handleChange}
            placeholder="e.g. B.Tech in Computer Science"
            className="
              h-14
              w-full
              rounded-lg
              border border-[#29435F]
              bg-[#020C19]
              px-4
              text-sm
              text-white
              outline-none
              transition
              placeholder:text-[#60758F]
              focus:border-[#087CFF]
              focus:ring-2
              focus:ring-[#087CFF]/20
            "
          />
        </div>

      </div>
    </div>
  );
};

export default ProfessionalInfo;
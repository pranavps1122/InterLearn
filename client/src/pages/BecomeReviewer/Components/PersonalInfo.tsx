import React from "react";
import { UserRound } from "lucide-react";
import type { SectionProps } from "../types";

const PersonalInfo: React.FC<SectionProps> = ({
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
      
      {/* Section Header */}
      <div className="flex items-center gap-4 border-b border-[#087CFF] pb-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#00A8FF] bg-[#062A47]">
          <UserRound
            size={24}
            strokeWidth={1.8}
            className="text-[#00A8FF]"
          />
        </div>

        <h2 className="text-2xl font-semibold text-white">
          Personal Information
        </h2>
      </div>

      {/* Form */}
      <div className="mt-9 grid grid-cols-1 gap-x-7 gap-y-7 md:grid-cols-2">

        {/* Full Name */}
        <div>
          <label
            htmlFor="full_name"
            className="mb-2 block text-sm font-medium text-[#C4D5EA]"
          >
            FULL NAME <span className="text-red-400">*</span>
          </label>

          <input
            id="full_name"
            type="text"
            name="full_name"
            value={formData.full_name}
            onChange={handleChange}
            placeholder="Enter your full name"
            className={`
              h-14 w-full rounded-lg border
              bg-[#020C19]
              px-4
              text-sm text-white
              outline-none
              transition
              placeholder:text-[#60758F]
              focus:border-[#087CFF]
              focus:ring-2
              focus:ring-[#087CFF]/20
              ${
                errors?.full_name
                  ? "border-red-500"
                  : "border-[#29435F]"
              }
            `}
          />

          {errors?.full_name && (
            <p className="mt-2 text-sm text-red-400">
              {errors.full_name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-[#C4D5EA]"
          >
            EMAIL <span className="text-red-400">*</span>
          </label>

          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className={`
              h-14 w-full rounded-lg border
              bg-[#020C19]
              px-4
              text-sm text-white
              outline-none
              transition
              placeholder:text-[#60758F]
              focus:border-[#087CFF]
              focus:ring-2
              focus:ring-[#087CFF]/20
              ${
                errors?.email
                  ? "border-red-500"
                  : "border-[#29435F]"
              }
            `}
          />

          {errors?.email && (
            <p className="mt-2 text-sm text-red-400">
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-sm font-medium text-[#C4D5EA]"
          >
            PHONE <span className="text-red-400">*</span>
          </label>

          <input
            id="phone"
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            className={`
              h-14 w-full rounded-lg border
              bg-[#020C19]
              px-4
              text-sm text-white
              outline-none
              transition
              placeholder:text-[#60758F]
              focus:border-[#087CFF]
              focus:ring-2
              focus:ring-[#087CFF]/20
              ${
                errors?.phone
                  ? "border-red-500"
                  : "border-[#29435F]"
              }
            `}
          />

          {errors?.phone && (
            <p className="mt-2 text-sm text-red-400">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Experience */}
        <div>
          <label
            htmlFor="experience_years"
            className="mb-2 block text-sm font-medium text-[#C4D5EA]"
          >
            YEARS OF EXPERIENCE{" "}
            <span className="text-red-400">*</span>
          </label>

          <input
            id="experience_years"
            type="number"
            name="experience_years"
            min="0"
            value={formData.experience_years}
            onChange={handleChange}
            placeholder="Enter years of experience"
            className={`
              h-14 w-full rounded-lg border
              bg-[#020C19]
              px-4
              text-sm text-white
              outline-none
              transition
              placeholder:text-[#60758F]
              focus:border-[#087CFF]
              focus:ring-2
              focus:ring-[#087CFF]/20
              ${
                errors?.experience_years
                  ? "border-red-500"
                  : "border-[#29435F]"
              }
            `}
          />

          {errors?.experience_years && (
            <p className="mt-2 text-sm text-red-400">
              {errors.experience_years}
            </p>
          )}
        </div>

      </div>
    </div>
  );
};

export default PersonalInfo;
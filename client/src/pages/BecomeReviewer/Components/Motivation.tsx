import React from "react";
import { Pencil } from "lucide-react";
import type { SectionProps } from "../types";

const Motivation: React.FC<SectionProps> = ({
  formData,
  setFormData,
  errors,
  setErrors,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      motivation: e.target.value,
    });

    if (errors && errors.motivation) {
      setErrors!({
        ...errors,
        motivation: "",
      });
    }
  };

  return (
    <div className="w-full rounded-2xl border border-[#1D3A5C] bg-[#0020B17] p-8 md:p-10">

      {/* Header */}
      <div className="flex items-center gap-4 border-b border-[#087CFF] pb-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#00A8FF] bg-[#062A47]">
          <Pencil
            size={24}
            strokeWidth={1.8}
            className="text-[#00A8FF]"
          />
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-white">
            Why Join Us?
          </h2>

          <p className="mt-1 text-sm text-[#71869F]">
            Tell us why you would like to become an InterLearn reviewer.
          </p>
        </div>
      </div>

      {/* Motivation */}
      <div className="mt-9">
        <label
          htmlFor="motivation"
          className="mb-2 block text-sm font-medium text-[#C4D5EA]"
        >
          TELL US YOUR MOTIVATION{" "}
          <span className="text-red-400">*</span>
        </label>

        <p className="mb-4 text-xs text-[#60758F]">
          Share your experience, interests, and what motivates you to
          contribute as a reviewer.
        </p>

        <textarea
          id="motivation"
          name="motivation"
          value={formData.motivation}
          onChange={handleChange}
          rows={9}
          placeholder="Share why you want to become a reviewer..."
          className={`
            w-full
            resize-none
            rounded-lg
            border
            bg-[#020C19]
            px-5
            py-4
            text-sm
            leading-6
            text-white
            outline-none
            transition
            placeholder:text-[#60758F]
            focus:border-[#087CFF]
            focus:ring-2
            focus:ring-[#087CFF]/20
            ${
              errors?.motivation
                ? "border-red-500"
                : "border-[#29435F]"
            }
          `}
        />

        {errors?.motivation && (
          <p className="mt-2 text-sm text-red-400">
            {errors.motivation}
          </p>
        )}

        {/* Character count */}
        <div className="mt-2 flex justify-end">
          <span className="text-xs text-[#526A84]">
            {formData.motivation.length} characters
          </span>
        </div>
      </div>
    </div>
  );
};

export default Motivation;
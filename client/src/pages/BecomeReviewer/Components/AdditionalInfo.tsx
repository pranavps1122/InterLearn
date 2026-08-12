import React from "react";
import { FileText } from "lucide-react";
import type { SectionProps } from "../types";

const AdditionalInfo: React.FC<SectionProps> = ({
  formData,
  setFormData,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      additional_info: e.target.value,
    });
  };

  return (
    <div className="w-full rounded-2xl border border-[#1D3A5C] bg-[#0020B17] p-8 md:p-10">

      {/* Header */}
      <div className="flex items-center gap-4 border-b border-[#087CFF] pb-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#00A8FF] bg-[#062A47]">
          <FileText
            size={24}
            strokeWidth={1.8}
            className="text-[#00A8FF]"
          />
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-white">
            Additional Information
          </h2>

          <p className="mt-1 text-sm text-[#71869F]">
            Share anything else that may help us understand your profile.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="mt-9">
        <label
          htmlFor="additional_info"
          className="mb-2 block text-sm font-medium text-[#C4D5EA]"
        >
          ANYTHING ELSE YOU WANT TO SHARE?
        </label>

        <p className="mb-4 text-xs text-[#60758F]">
          You can mention relevant experience, achievements, certifications,
          or anything else you think is important.
        </p>

        <textarea
          id="additional_info"
          name="additional_info"
          value={formData.additional_info}
          onChange={handleChange}
          placeholder="Write anything important here..."
          rows={8}
          className="
            w-full
            resize-none
            rounded-lg
            border border-[#29435F]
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
          "
        />

        <div className="mt-2 flex justify-end">
          <span className="text-xs text-[#526A84]">
            {formData.additional_info.length} characters
          </span>
        </div>
      </div>
    </div>
  );
};

export default AdditionalInfo;
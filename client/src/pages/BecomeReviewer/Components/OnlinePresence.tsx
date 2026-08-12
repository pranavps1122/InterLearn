import React from "react";
import { Globe, Linkedin, BriefcaseBusiness } from "lucide-react";
import type { SectionProps } from "../types";

const OnlinePresence: React.FC<SectionProps> = ({
  formData,
  setFormData,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="w-full rounded-2xl border border-[#1D3A5C] bg-[#0020B17] p-8 md:p-10">

      {/* Header */}
      <div className="flex items-center gap-4 border-b border-[#087CFF] pb-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#00A8FF] bg-[#062A47]">
          <Globe
            size={24}
            strokeWidth={1.8}
            className="text-[#00A8FF]"
          />
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-white">
            Online Presence
          </h2>

          <p className="mt-1 text-sm text-[#71869F]">
            Share your professional profiles and portfolio.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="mt-9 grid grid-cols-1 gap-7 md:grid-cols-2">

        {/* LinkedIn */}
        <div>
          <label
            htmlFor="linkedin_url"
            className="mb-2 block text-sm font-medium text-[#C4D5EA]"
          >
            LINKEDIN URL
          </label>

          <div className="relative">
            <Linkedin
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#60758F]"
            />

            <input
              id="linkedin_url"
              type="url"
              name="linkedin_url"
              value={formData.linkedin_url}
              onChange={handleChange}
              placeholder="https://linkedin.com/in/your-profile"
              className="
                h-14
                w-full
                rounded-lg
                border border-[#29435F]
                bg-[#020C19]
                pl-11
                pr-4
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

          <p className="mt-2 text-xs text-[#526A84]">
            Add your LinkedIn profile if available.
          </p>
        </div>

        {/* Portfolio */}
        <div>
          <label
            htmlFor="portfolio_url"
            className="mb-2 block text-sm font-medium text-[#C4D5EA]"
          >
            PORTFOLIO URL
          </label>

          <div className="relative">
            <BriefcaseBusiness
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#60758F]"
            />

            <input
              id="portfolio_url"
              type="url"
              name="portfolio_url"
              value={formData.portfolio_url}
              onChange={handleChange}
              placeholder="https://yourportfolio.com"
              className="
                h-14
                w-full
                rounded-lg
                border border-[#29435F]
                bg-[#020C19]
                pl-11
                pr-4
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

          <p className="mt-2 text-xs text-[#526A84]">
            Add your personal or professional portfolio.
          </p>
        </div>

      </div>
    </div>
  );
};

export default OnlinePresence;
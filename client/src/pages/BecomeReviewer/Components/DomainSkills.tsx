import React from "react";
import {
  Layers,
  Plus,
  Trash2,
  ChevronDown,
} from "lucide-react";
import type { SectionProps } from "../types";

const DomainSkills: React.FC<SectionProps> = ({
  formData,
  setFormData,
}) => {
  // ---------------- Options ----------------

  const domainOptions = [
    "MERN Stack",
    "Flutter",
    "Game Development",
    "Data Science",
    "Java Development",
    "Python Development",
    "Cybersecurity",
  ];

  const skillOptions = [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "TypeScript",
    "JavaScript",
    "Flutter",
    "Python",
    "Java",
    "SQL",
    "Docker",
    "Git",
    "AWS",
  ];

  // ---------------- Domains ----------------

  const addDomain = () => {
    setFormData({
      ...formData,
      domains: [...formData.domains, ""],
    });
  };

  const updateDomain = (value: string, index: number) => {
    const updated = [...formData.domains];
    updated[index] = value;

    setFormData({
      ...formData,
      domains: updated,
    });
  };

  const removeDomain = (index: number) => {
    setFormData({
      ...formData,
      domains: formData.domains.filter((_, i) => i !== index),
    });
  };

  // ---------------- Skills ----------------

  const addSkill = () => {
    setFormData({
      ...formData,
      skills: [
        ...formData.skills,
        {
          name: "",
          level: "Beginner",
        },
      ],
    });
  };

  const updateSkill = (
    index: number,
    key: "name" | "level",
    value: string
  ) => {
    const updated = [...formData.skills];

    updated[index][key] = value as any;

    setFormData({
      ...formData,
      skills: updated,
    });
  };

  const removeSkill = (index: number) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="w-full rounded-2xl border border-[#1D3A5C] bg-[#0020B17] p-8 md:p-10">

      {/* ================= HEADER ================= */}

      <div className="flex items-center gap-4 border-b border-[#087CFF] pb-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#00A8FF] bg-[#062A47]">
          <Layers
            size={24}
            strokeWidth={1.8}
            className="text-[#00A8FF]"
          />
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-white">
            Domains & Skills
          </h2>

          <p className="mt-1 text-sm text-[#71869F]">
            Tell us about your areas of expertise and technical skills.
          </p>
        </div>
      </div>

      {/* ================= DOMAINS ================= */}

      <div className="mt-9">

        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <label className="block text-sm font-medium text-[#C4D5EA]">
              EXPERT DOMAINS
            </label>

            <p className="mt-1 text-xs text-[#60758F]">
              Select the areas where you have professional expertise.
            </p>
          </div>

          <button
            type="button"
            onClick={addDomain}
            className="
              flex shrink-0 items-center gap-2
              rounded-lg
              border border-[#087CFF]
              bg-[#062A47]
              px-4 py-2
              text-sm
              font-medium
              text-[#4D9CFF]
              transition
              hover:bg-[#087CFF]
              hover:text-white
              active:scale-[0.98]
            "
          >
            <Plus size={17} />
            Add Domain
          </button>
        </div>

        {formData.domains.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#29435F] bg-[#020C19] px-5 py-7 text-center">
            <p className="text-sm text-[#60758F]">
              No domains added yet.
            </p>
          </div>
        ) : (
          <div className="space-y-3">

            {formData.domains.map((domain, index) => (
              <div
                key={index}
                className="flex items-center gap-3"
              >

                {/* Domain Dropdown */}

                <div className="relative flex-1">
                  <select
                    value={domain}
                    onChange={(e) =>
                      updateDomain(e.target.value, index)
                    }
                    className="
                      h-14
                      w-full
                      appearance-none
                      rounded-lg
                      border border-[#29435F]
                      bg-[#020C19]
                      px-4
                      pr-11
                      text-sm
                      text-white
                      outline-none
                      transition
                      focus:border-[#087CFF]
                      focus:ring-2
                      focus:ring-[#087CFF]/20
                    "
                  >
                    <option value="">
                      Select a domain
                    </option>

                    {domainOptions.map((option) => (
                      <option
                        key={option}
                        value={option}
                      >
                        {option}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={18}
                    strokeWidth={1.8}
                    className="
                      pointer-events-none
                      absolute
                      right-4
                      top-1/2
                      -translate-y-1/2
                      text-[#60758F]
                    "
                  />
                </div>

                {/* Remove Domain */}

                <button
                  type="button"
                  onClick={() => removeDomain(index)}
                  className="
                    flex h-14 w-14 shrink-0
                    items-center justify-center
                    rounded-lg
                    border border-[#4A2930]
                    bg-[#1B1014]
                    text-[#E57373]
                    transition
                    hover:border-red-500
                    hover:bg-[#2A1419]
                    active:scale-[0.98]
                  "
                  title="Remove domain"
                >
                  <Trash2 size={18} />
                </button>

              </div>
            ))}

          </div>
        )}
      </div>

      {/* ================= DIVIDER ================= */}

      <div className="my-10 h-px bg-[#1D3A5C]" />

      {/* ================= SKILLS ================= */}

      <div>

        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <label className="block text-sm font-medium text-[#C4D5EA]">
              SKILLS & PROFICIENCY
            </label>

            <p className="mt-1 text-xs text-[#60758F]">
              Select your technical skills and proficiency level.
            </p>
          </div>

          <button
            type="button"
            onClick={addSkill}
            className="
              flex shrink-0 items-center gap-2
              rounded-lg
              border border-[#087CFF]
              bg-[#062A47]
              px-4 py-2
              text-sm
              font-medium
              text-[#4D9CFF]
              transition
              hover:bg-[#087CFF]
              hover:text-white
              active:scale-[0.98]
            "
          >
            <Plus size={17} />
            Add Skill
          </button>
        </div>

        {formData.skills.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#29435F] bg-[#020C19] px-5 py-7 text-center">
            <p className="text-sm text-[#60758F]">
              No skills added yet.
            </p>
          </div>
        ) : (
          <div className="space-y-4">

            {formData.skills.map((skill, index) => (
              <div
                key={index}
                className="
                  grid
                  grid-cols-1
                  gap-3
                  rounded-xl
                  border border-[#1D3A5C]
                  bg-[#041225]
                  p-4
                  md:grid-cols-[1fr_220px_56px]
                "
              >

                {/* Skill */}

                <div>
                  <label className="mb-2 block text-xs font-medium text-[#71869F]">
                    SKILL
                  </label>

                  <div className="relative">
                    <select
                      value={skill.name}
                      onChange={(e) =>
                        updateSkill(
                          index,
                          "name",
                          e.target.value
                        )
                      }
                      className="
                        h-12
                        w-full
                        appearance-none
                        rounded-lg
                        border border-[#29435F]
                        bg-[#020C19]
                        px-4
                        pr-11
                        text-sm
                        text-white
                        outline-none
                        transition
                        focus:border-[#087CFF]
                        focus:ring-2
                        focus:ring-[#087CFF]/20
                      "
                    >
                      <option value="">
                        Select a skill
                      </option>

                      {skillOptions.map((option) => (
                        <option
                          key={option}
                          value={option}
                        >
                          {option}
                        </option>
                      ))}
                    </select>

                    <ChevronDown
                      size={18}
                      strokeWidth={1.8}
                      className="
                        pointer-events-none
                        absolute
                        right-4
                        top-1/2
                        -translate-y-1/2
                        text-[#60758F]
                      "
                    />
                  </div>
                </div>

                {/* Proficiency */}

                <div>
                  <label className="mb-2 block text-xs font-medium text-[#71869F]">
                    PROFICIENCY
                  </label>

                  <div className="relative">
                    <select
                      value={skill.level}
                      onChange={(e) =>
                        updateSkill(
                          index,
                          "level",
                          e.target.value
                        )
                      }
                      className="
                        h-12
                        w-full
                        appearance-none
                        rounded-lg
                        border border-[#29435F]
                        bg-[#020C19]
                        px-4
                        pr-11
                        text-sm
                        text-white
                        outline-none
                        transition
                        focus:border-[#087CFF]
                        focus:ring-2
                        focus:ring-[#087CFF]/20
                      "
                    >
                      <option value="Beginner">
                        Beginner
                      </option>

                      <option value="Intermediate">
                        Intermediate
                      </option>

                      <option value="Advanced">
                        Advanced
                      </option>

                      <option value="Expert">
                        Expert
                      </option>
                    </select>

                    <ChevronDown
                      size={18}
                      strokeWidth={1.8}
                      className="
                        pointer-events-none
                        absolute
                        right-4
                        top-1/2
                        -translate-y-1/2
                        text-[#60758F]
                      "
                    />
                  </div>
                </div>

                {/* Remove Skill */}

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => removeSkill(index)}
                    className="
                      flex h-12 w-full
                      items-center justify-center
                      rounded-lg
                      border border-[#4A2930]
                      bg-[#1B1014]
                      text-[#E57373]
                      transition
                      hover:border-red-500
                      hover:bg-[#2A1419]
                      active:scale-[0.98]
                      md:w-12
                    "
                    title="Remove skill"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
};

export default DomainSkills;
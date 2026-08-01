import type { ResumeData, ListSection } from "./types";

export const STORAGE_KEY = "aura_cv_data_v2";
export const THEME_KEY = "aura_cv_theme";
export const TUTORIAL_VIDEO_ID = "g-_xV56jKcU";

export const STEPS: { id: string; title: string }[] = [
  { id: "welcome", title: "Welcome" },
  { id: "level", title: "Career Level" },
  { id: "personal", title: "Personal Details" },
  { id: "objective", title: "Objective" },
  { id: "summary", title: "Professional Summary" },
  { id: "education", title: "Education" },
  { id: "experience", title: "Experience" },
  { id: "skills", title: "Skills" },
  { id: "projects", title: "Projects" },
  { id: "certifications", title: "Certifications" },
  { id: "languages", title: "Languages" },
  { id: "volunteer", title: "Volunteer Work" },
  { id: "awards", title: "Awards" },
  { id: "hobbies", title: "Hobbies" },
  { id: "references", title: "References" },
  { id: "templates", title: "Templates" },
  { id: "customize", title: "Customize" },
  { id: "download", title: "Download" },
];

export const TEMPLATES = [
  "Standard", "Modern", "Minimal", "Professional", "Executive", "Creative",
  "Elegant", "Corporate", "Developer", "Academic", "Designer", "Business", "Classic",
];

export const SIDEBAR_TEMPLATES = ["modern", "professional", "creative"];

export const CAREER_LEVELS: { name: string; emoji: string }[] = [
  { name: "High School", emoji: "🎓" },
  { name: "College Student", emoji: "🎒" },
  { name: "Entry Level", emoji: "🚀" },
  { name: "Mid-Level", emoji: "💼" },
  { name: "Senior Professional", emoji: "🏆" },
  { name: "Manager", emoji: "📋" },
  { name: "Director", emoji: "🧭" },
  { name: "Executive / CEO", emoji: "👔" },
  { name: "Freelancer", emoji: "🌟" },
  { name: "Career Changer", emoji: "🔄" },
];

export const ACTION_VERBS = [
  "Achieved", "Spearheaded", "Engineered", "Optimized", "Transformed",
  "Mentored", "Pioneered", "Streamlined", "Negotiated", "Architected",
  "Launched", "Delivered", "Increased", "Reduced", "Automated",
];

export interface FieldSchema {
  id: string;
  label: string;
  type: "text" | "email" | "number" | "textarea";
  half: boolean;
}

export const SCHEMAS: Record<ListSection, FieldSchema[]> = {
  education: [
    { id: "school", label: "School / University", type: "text", half: false },
    { id: "degree", label: "Degree / Major", type: "text", half: true },
    { id: "year", label: "Graduation Year", type: "text", half: true },
    { id: "gpa", label: "GPA (Optional)", type: "text", half: true },
    { id: "location", label: "Location", type: "text", half: true },
  ],
  experience: [
    { id: "company", label: "Company Name", type: "text", half: true },
    { id: "title", label: "Job Title", type: "text", half: true },
    { id: "startDate", label: "Start Date", type: "text", half: true },
    { id: "endDate", label: "End Date", type: "text", half: true },
    { id: "description", label: "Description (one achievement per line)", type: "textarea", half: false },
  ],
  skills: [
    { id: "name", label: "Skill Name", type: "text", half: true },
    { id: "level", label: "Level (1-5)", type: "number", half: true },
  ],
  projects: [
    { id: "name", label: "Project Name", type: "text", half: true },
    { id: "link", label: "Project Link", type: "text", half: true },
    { id: "description", label: "Description", type: "textarea", half: false },
  ],
  certifications: [
    { id: "name", label: "Certification Name", type: "text", half: true },
    { id: "issuer", label: "Issuer", type: "text", half: true },
    { id: "year", label: "Year", type: "text", half: true },
  ],
  languages: [
    { id: "name", label: "Language", type: "text", half: true },
    { id: "proficiency", label: "Proficiency", type: "text", half: true },
  ],
  volunteer: [
    { id: "organization", label: "Organization", type: "text", half: true },
    { id: "role", label: "Role", type: "text", half: true },
    { id: "description", label: "Description", type: "textarea", half: false },
  ],
  awards: [
    { id: "title", label: "Award Title", type: "text", half: true },
    { id: "year", label: "Year", type: "text", half: true },
  ],
  hobbies: [
    { id: "name", label: "Hobby / Interest", type: "text", half: false },
  ],
  references: [
    { id: "name", label: "Reference Name", type: "text", half: true },
    { id: "contact", label: "Contact Info", type: "text", half: true },
  ],
};

export const PERSONAL_SCHEMA: FieldSchema[] = [
  { id: "firstName", label: "First Name", type: "text", half: true },
  { id: "lastName", label: "Last Name", type: "text", half: true },
  { id: "title", label: "Professional Title", type: "text", half: false },
  { id: "email", label: "Email", type: "email", half: true },
  { id: "phone", label: "Phone", type: "text", half: true },
  { id: "address", label: "Address / City", type: "text", half: false },
  { id: "linkedin", label: "LinkedIn URL", type: "text", half: true },
  { id: "website", label: "Portfolio / Website", type: "text", half: true },
];

export const emptyItem = (section: ListSection): Record<string, string> => {
  const item: Record<string, string> = {};
  SCHEMAS[section].forEach((f) => (item[f.id] = ""));
  return item;
};

export const itemLabel = (section: ListSection, item: Record<string, string>): string => {
  switch (section) {
    case "education": return item.school || item.degree || "Education";
    case "experience": return item.title || item.company || "Experience";
    case "skills": return item.name || "Skill";
    case "projects": return item.name || "Project";
    case "certifications": return item.name || "Certification";
    case "languages": return item.name || "Language";
    case "volunteer": return item.role || item.organization || "Volunteer";
    case "awards": return item.title || "Award";
    case "hobbies": return item.name || "Hobby";
    case "references": return item.name || "Reference";
    default: return "Entry";
  }
};

export const freshData = (): ResumeData => ({
  level: "",
  personal: { firstName: "", lastName: "", title: "", email: "", phone: "", address: "", linkedin: "", website: "" },
  objective: "",
  summary: "",
  education: [],
  experience: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  volunteer: [],
  awards: [],
  hobbies: [],
  references: [],
  settings: { template: "modern", color: "#2563eb", font: "sans", size: "A4" },
});

export const normalizeData = (raw: unknown): ResumeData => {
  const base = freshData();
  if (!raw || typeof raw !== "object") return base;
  const d = raw as Partial<ResumeData>;
  return {
    level: typeof d.level === "string" ? d.level : base.level,
    personal: { ...base.personal, ...(d.personal ?? {}) },
    objective: typeof d.objective === "string" ? d.objective : "",
    summary: typeof d.summary === "string" ? d.summary : "",
    education: Array.isArray(d.education) ? d.education : [],
    experience: Array.isArray(d.experience) ? d.experience : [],
    skills: Array.isArray(d.skills) ? d.skills : [],
    projects: Array.isArray(d.projects) ? d.projects : [],
    certifications: Array.isArray(d.certifications) ? d.certifications : [],
    languages: Array.isArray(d.languages) ? d.languages : [],
    volunteer: Array.isArray(d.volunteer) ? d.volunteer : [],
    awards: Array.isArray(d.awards) ? d.awards : [],
    hobbies: Array.isArray(d.hobbies) ? d.hobbies : [],
    references: Array.isArray(d.references) ? d.references : [],
    settings: { ...base.settings, ...(d.settings ?? {}) },
  };
};

export const loadData = (): ResumeData => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeData(JSON.parse(raw)) : freshData();
  } catch {
    return freshData();
  }
};

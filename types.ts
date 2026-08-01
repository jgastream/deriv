export interface PersonalInfo {
  firstName: string;
  lastName: string;
  title: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  website: string;
}

export interface EducationItem { school: string; degree: string; year: string; gpa: string; location: string; }
export interface ExperienceItem { company: string; title: string; startDate: string; endDate: string; description: string; }
export interface SkillItem { name: string; level: string; }
export interface ProjectItem { name: string; link: string; description: string; }
export interface CertificationItem { name: string; issuer: string; year: string; }
export interface LanguageItem { name: string; proficiency: string; }
export interface VolunteerItem { organization: string; role: string; description: string; }
export interface AwardItem { title: string; year: string; }
export interface ReferenceItem { name: string; contact: string; }
export interface HobbyItem { name: string; }

export interface Settings {
  template: string;
  color: string;
  font: "sans" | "serif" | "mono";
  size: "A4" | "Letter";
}

export interface ResumeData {
  level: string;
  personal: PersonalInfo;
  objective: string;
  summary: string;
  education: EducationItem[];
  experience: ExperienceItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
  volunteer: VolunteerItem[];
  awards: AwardItem[];
  hobbies: HobbyItem[];
  references: ReferenceItem[];
  settings: Settings;
}

export type ListSection =
  | "education"
  | "experience"
  | "skills"
  | "projects"
  | "certifications"
  | "languages"
  | "volunteer"
  | "awards"
  | "hobbies"
  | "references";

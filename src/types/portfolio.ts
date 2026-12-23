export type ProjectCategory = "Machine Learning" | "Data Analysis" | "Deep Learning";

export type ProjectStatus = "Completed" | "Case Study" | "In Progress";

export interface ProjectStat {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  technologies: string[];
  image: string;
  imageAlt: string;
  metric?: string;
  stats?: ProjectStat[];
  demoUrl?: string;
  repoUrl?: string;
}

export type SkillIconId =
  | "python"
  | "sql"
  | "pandas"
  | "numpy"
  | "matplotlib"
  | "seaborn"
  | "scikit"
  | "tensorflow"
  | "colab"
  | "looker"
  | "git";

export interface SkillItem {
  name: string;
  icon: SkillIconId;
}

export interface JourneyItem {
  period: string;
  institution: string;
  summary: string;
  emphasis?: string;
  trailingSummary?: string;
  isCurrent?: boolean;
}

export interface StatItem {
  label: string;
  value?: string;
  href?: string;
  icon: "projects" | "certificates" | "experience";
}

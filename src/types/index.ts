export type Course = {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  description?: string;
  category: string;
  price: number | string;
  duration: string;
  level: string;
  has_kit: boolean;
  kit_name: string | null;
  platform_type: string;
  is_published: boolean;
  /** On a course page this is only a preview: the first few projects. Enrolled students can load them all. */
  projects?: CourseProject[];
  /** How many projects the course has in all. */
  project_count?: number;
  sections?: CourseSection[];
};

/** A level of a course, like "Beginner", and how many projects it has. */
export type CourseSection = {
  title: string | null;
  tools: string | null;
  project_count: number;
};

export type CourseProject = {
  id: string;
  title: string;
  description: string;
  /** Some courses are split in levels, like "Beginner". */
  section: string | null;
  /** What the level uses, like "HTML + CSS". */
  section_tools: string | null;
  order_no: number;
};

export type User = {
  id: string;
  first_name: string;
  last_name: string | null;
  email: string;
  phone: string | null;
  role: string;
  is_active: boolean;
};

export type Enrollment = {
  id: string;
  status: string;
  progress_percent: number;
  course: Course;
};

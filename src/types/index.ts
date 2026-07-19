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
  modules?: CourseModule[];
};

export type CourseModule = {
  id: string;
  title: string;
  description: string | null;
  order_no: number;
  lessons: Lesson[];
};

export type Lesson = {
  id: string;
  title: string;
  description: string | null;
  lesson_type: string;
  duration_minutes: number;
  order_no: number;
  is_free_preview: boolean;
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

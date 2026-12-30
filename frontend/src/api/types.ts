/**
 * TypeScript mirrors of FastAPI Pydantic schemas in `app/schemas.py`.
 */

export interface ApiErrorDetail {
  loc?: (string | number)[];
  msg?: string;
  type?: string;
}

export interface ApiErrorEnvelope {
  error: {
    code: string;
    message: string;
    details?: ApiErrorDetail[];
  };
}

export interface RecordOut {
  id: string;
  created_at: string;
  updated_at: string;
}

export interface ContentFields {
  is_visible: boolean;
  order: number;
}

export interface HeroOut extends RecordOut {
  name: string;
  one_liner: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface AboutOut extends RecordOut {
  details: string;
  stick_figure_text: string;
  email: string;
  social_links: SocialLink[];
  resume_url: string | null;
}

export interface ProjectOut extends RecordOut, ContentFields {
  title: string;
  description: string;
  tags: string[];
  github_url: string;
  live_url: string | null;
  demo_video_url: string | null;
}

export interface CertOut extends RecordOut, ContentFields {
  title: string;
  issuer: string;
  issued_on: string; // ISO date YYYY-MM-DD
  image_url: string | null;
  verify_url: string | null;
}

export interface ExperienceOut extends RecordOut, ContentFields {
  role: string;
  company: string;
  start_date: string; // ISO date YYYY-MM-DD
  end_date: string | null; // ISO date YYYY-MM-DD
  description: string;
}

export interface AchievementOut extends RecordOut, ContentFields {
  title: string;
  details: string;
  achieved_on: string; // ISO date YYYY-MM-DD
}

export interface PostOut extends RecordOut, ContentFields {
  title: string;
  summary: string;
  medium_url: string;
  published_on: string;
}

export interface PosterOut {
  slot: 1 | 2 | 3;
  title: string;
  image_url: string | null;
  image_public_id: string | null;
}

export interface PortfolioOut {
  hero: HeroOut;
  about: AboutOut;
  projects: ProjectOut[];
  certs: CertOut[];
  experience: ExperienceOut[];
  achievements: AchievementOut[];
  posts: PostOut[];
  posters: PosterOut[];
}

export interface HealthOut {
  status: string;
  database: string;
}

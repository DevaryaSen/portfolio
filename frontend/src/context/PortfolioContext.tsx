import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ApiClientError } from '../api/client';
import { fetchAchievements } from '../api/achievements';
import { fetchCertifications } from '../api/certifications';
import { fetchExperience } from '../api/experience';
import { fetchPortfolioMeta } from '../api/portfolio';
import { fetchProjects } from '../api/projects';
import type {
  AboutOut,
  AchievementOut,
  CertOut,
  ExperienceOut,
  HeroOut,
  PostOut,
  PosterOut,
  ProjectOut,
} from '../api/types';

export interface ResourceState<T> {
  data: T;
  loading: boolean;
  error: string | null;
  errorCode: string | null;
  errorStatus: number | null;
  hasLoaded: boolean;
  retry: () => void;
}

interface PortfolioContextValue {
  projects: ResourceState<ProjectOut[]>;
  certifications: ResourceState<CertOut[]>;
  experience: ResourceState<ExperienceOut[]>;
  achievements: ResourceState<AchievementOut[]>;
  portfolio: ResourceState<{
    hero: HeroOut | null;
    about: AboutOut | null;
    posters: PosterOut[] | null;
    posts: PostOut[];
  }>;
  heroMeta: HeroOut | null;
  aboutMeta: AboutOut | null;
  postersMeta: PosterOut[] | null;
  postsMeta: PostOut[];
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function useCollectionResource<T>(
  fetcher: (signal?: AbortSignal) => Promise<T[]>
): ResourceState<T[]> {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [errorStatus, setErrorStatus] = useState<number | null>(null);
  const [hasLoaded, setHasLoaded] = useState<boolean>(false);
  const [nonce, setNonce] = useState<number>(0);

  const retry = useCallback(() => setNonce((n) => n + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setErrorCode(null);
    setErrorStatus(null);

    fetcher(controller.signal)
      .then((items) => {
        if (controller.signal.aborted) return;
        setData(items);
        setHasLoaded(true);
        setLoading(false);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        if (err instanceof ApiClientError) {
          setError(err.message);
          setErrorCode(err.code);
          setErrorStatus(err.status);
        } else {
          setError('An unexpected error occurred while loading content.');
          setErrorCode('unknown');
          setErrorStatus(0);
        }
        setLoading(false);
      });

    return () => controller.abort();
  }, [fetcher, nonce]);

  return { data, loading, error, errorCode, errorStatus, hasLoaded, retry };
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const projects = useCollectionResource(fetchProjects);
  const certifications = useCollectionResource(fetchCertifications);
  const experience = useCollectionResource(fetchExperience);
  const achievements = useCollectionResource(fetchAchievements);

  const [portfolioData, setPortfolioData] = useState<{
    hero: HeroOut | null;
    about: AboutOut | null;
    posters: PosterOut[] | null;
    posts: PostOut[];
  }>({ hero: null, about: null, posters: null, posts: [] });
  const [portfolioLoading, setPortfolioLoading] = useState<boolean>(true);
  const [portfolioError, setPortfolioError] = useState<string | null>(null);
  const [portfolioErrorCode, setPortfolioErrorCode] = useState<string | null>(null);
  const [portfolioErrorStatus, setPortfolioErrorStatus] = useState<number | null>(null);
  const [portfolioLoaded, setPortfolioLoaded] = useState<boolean>(false);
  const [portfolioNonce, setPortfolioNonce] = useState<number>(0);

  const retryPortfolio = useCallback(() => setPortfolioNonce((n) => n + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    setPortfolioLoading(true);
    setPortfolioError(null);
    setPortfolioErrorCode(null);
    setPortfolioErrorStatus(null);

    fetchPortfolioMeta(controller.signal)
      .then((payload) => {
        if (controller.signal.aborted) return;
        setPortfolioData({
          hero: payload.hero ?? null,
          about: payload.about ?? null,
          posters: payload.posters?.length ? payload.posters : null,
          posts: payload.posts?.length ? payload.posts : [],
        });
        setPortfolioLoaded(true);
        setPortfolioLoading(false);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setPortfolioData({ hero: null, about: null, posters: null, posts: [] });
        if (err instanceof ApiClientError) {
          setPortfolioError(err.message);
          setPortfolioErrorCode(err.code);
          setPortfolioErrorStatus(err.status);
        } else {
          setPortfolioError('Could not load profile data from GET /portfolio.');
          setPortfolioErrorCode('unknown');
          setPortfolioErrorStatus(0);
        }
        setPortfolioLoading(false);
      });

    return () => controller.abort();
  }, [portfolioNonce]);

  return (
    <PortfolioContext.Provider
      value={{
        projects,
        certifications,
        experience,
        achievements,
        portfolio: {
          data: portfolioData,
          loading: portfolioLoading,
          error: portfolioError,
          errorCode: portfolioErrorCode,
          errorStatus: portfolioErrorStatus,
          hasLoaded: portfolioLoaded,
          retry: retryPortfolio,
        },
        heroMeta: portfolioData.hero,
        aboutMeta: portfolioData.about,
        postersMeta: portfolioData.posters,
        postsMeta: portfolioData.posts,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
}

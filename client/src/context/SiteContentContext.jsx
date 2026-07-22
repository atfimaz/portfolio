import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { defaultSiteContent, STORAGE_KEY } from "../constants/content";
import {
  getSiteContent,
  resetSiteContent as resetSiteContentApi,
  updateSiteContent as updateSiteContentApi,
} from "../services/siteContentService";

const SiteContentContext = createContext(null);

function mergeContent(data = {}) {
  return {
    ...defaultSiteContent,
    ...data,
    socials: {
      ...defaultSiteContent.socials,
      ...(data.socials || {}),
    },
    highlights: Array.isArray(data.highlights)
      ? data.highlights
      : defaultSiteContent.highlights,
    skillsByCategory: Array.isArray(data.skillsByCategory)
      ? data.skillsByCategory
      : defaultSiteContent.skillsByCategory,
    experience: Array.isArray(data.experience)
      ? data.experience
      : defaultSiteContent.experience,
    blogs: Array.isArray(data.blogs) ? data.blogs : defaultSiteContent.blogs,
  };
}

function readLocalContent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return mergeContent(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(defaultSiteContent);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const contentRef = useRef(content);

  useEffect(() => {
    contentRef.current = content;
  }, [content]);

  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      setLoading(true);

      try {
        let next = mergeContent(await getSiteContent());
        const localContent = readLocalContent();
        const hasAdminToken = Boolean(localStorage.getItem("accessToken"));

        // One-time migration for admin edits previously stored only in the browser.
        if (localContent && hasAdminToken) {
          try {
            next = mergeContent(await updateSiteContentApi(localContent));
            localStorage.removeItem(STORAGE_KEY);
          } catch {
            // Keep server content if migration fails.
          }
        }

        if (!cancelled) {
          setContent(next);
        }
      } catch {
        if (!cancelled) {
          setContent(readLocalContent() || defaultSiteContent);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    bootstrap();

    return () => {
      cancelled = true;
    };
  }, []);

  const persistContent = useCallback(async (next) => {
    setSaving(true);
    try {
      const saved = mergeContent(await updateSiteContentApi(next));
      contentRef.current = saved;
      setContent(saved);
      localStorage.removeItem(STORAGE_KEY);
      return saved;
    } finally {
      setSaving(false);
    }
  }, []);

  const updateContent = useCallback(
    async (patch) => {
      const next = mergeContent({ ...contentRef.current, ...patch });
      contentRef.current = next;
      setContent(next);
      return persistContent(next);
    },
    [persistContent],
  );

  const setBlogs = useCallback(
    async (blogs) => {
      const next = mergeContent({ ...contentRef.current, blogs });
      contentRef.current = next;
      setContent(next);
      return persistContent(next);
    },
    [persistContent],
  );

  const setSkills = useCallback(
    async (skillsByCategory) => {
      const next = mergeContent({
        ...contentRef.current,
        skillsByCategory,
      });
      contentRef.current = next;
      setContent(next);
      return persistContent(next);
    },
    [persistContent],
  );

  const setExperience = useCallback(
    async (experience) => {
      const next = mergeContent({ ...contentRef.current, experience });
      contentRef.current = next;
      setContent(next);
      return persistContent(next);
    },
    [persistContent],
  );

  const resetContent = useCallback(async () => {
    setSaving(true);
    try {
      const saved = mergeContent(await resetSiteContentApi());
      contentRef.current = saved;
      setContent(saved);
      localStorage.removeItem(STORAGE_KEY);
      return saved;
    } finally {
      setSaving(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      content,
      loading,
      saving,
      updateContent,
      setBlogs,
      setSkills,
      setExperience,
      resetContent,
    }),
    [
      content,
      loading,
      saving,
      updateContent,
      setBlogs,
      setSkills,
      setExperience,
      resetContent,
    ],
  );

  return (
    <SiteContentContext.Provider value={value}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const context = useContext(SiteContentContext);

  if (!context) {
    throw new Error("useSiteContent must be used within a SiteContentProvider");
  }

  return context;
}

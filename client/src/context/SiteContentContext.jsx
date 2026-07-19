import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { defaultSiteContent, STORAGE_KEY } from "../constants/content";

const SiteContentContext = createContext(null);

function loadContent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSiteContent;
    return { ...defaultSiteContent, ...JSON.parse(raw) };
  } catch {
    return defaultSiteContent;
  }
}

function persist(content) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
}

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(loadContent);

  const updateContent = useCallback((patch) => {
    setContent((current) => {
      const next = { ...current, ...patch };
      persist(next);
      return next;
    });
  }, []);

  const setBlogs = useCallback((blogs) => {
    setContent((current) => {
      const next = { ...current, blogs };
      persist(next);
      return next;
    });
  }, []);

  const setSkills = useCallback((skillsByCategory) => {
    setContent((current) => {
      const next = { ...current, skillsByCategory };
      persist(next);
      return next;
    });
  }, []);

  const resetContent = useCallback(() => {
    persist(defaultSiteContent);
    setContent(defaultSiteContent);
  }, []);

  const value = useMemo(
    () => ({
      content,
      updateContent,
      setBlogs,
      setSkills,
      resetContent,
    }),
    [content, updateContent, setBlogs, setSkills, resetContent],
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

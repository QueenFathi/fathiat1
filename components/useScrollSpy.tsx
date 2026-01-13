import { useEffect, useRef, useState } from "react";

export const useScrollSpy = () => {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const sections =
      document.querySelectorAll<HTMLElement>("[data-section]");

    if (!sections.length) return;

    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -40% 0px", //
        threshold: 0,
      }
    );

    sections.forEach((section) =>
      observer.current?.observe(section)
    );

    return () => observer.current?.disconnect();
  }, []);

  return activeSection;
};

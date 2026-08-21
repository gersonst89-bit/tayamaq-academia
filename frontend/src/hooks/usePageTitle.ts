import { useEffect } from 'react';

export const usePageTitle = (title: string) => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${title} | TAYAMAQ Academy`;
    return () => {
      document.title = prevTitle;
    };
  }, [title]);
};

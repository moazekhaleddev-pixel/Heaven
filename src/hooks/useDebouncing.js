import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export function useDebouncing(delay = 500) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get("query");

  const [query, setQuery] = useState(() => urlQuery || "");
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);

  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    if (urlQuery === null) {
      setQuery("");
    } else if (urlQuery !== query.trim()) {
      setQuery(urlQuery);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      const trimmedQuery = query.trim();
      const currentUrlQuery = searchParams.get("query") || "";

      if (trimmedQuery === currentUrlQuery) return;

      setSearchParams(
        (prevParams) => {
          const nextParams = new URLSearchParams(prevParams);

          if (trimmedQuery) {
            nextParams.set("query", trimmedQuery);
          } else {
            nextParams.delete("query");
          }

          if (nextParams.has("page")) {
            nextParams.set("page", "1");
          }

          return nextParams;
        },
        { replace: true },
      );
    }, delay);

    return () => clearTimeout(timer);
  }, [query, delay, searchParams, setSearchParams]);

  return { query, setQuery };
}

import { createContext, useContext } from "react";
import { useIsFetching } from "@tanstack/react-query";

const LoaderContext = createContext();

export default function LoaderProvider({ children }) {
  const isFetching = useIsFetching();
  const isLoading = isFetching > 0;

  return (
    <LoaderContext.Provider value={{ isLoading }}>
      {children}
    </LoaderContext.Provider>
  );
}

export const useLoader = () => {
  const context = useContext(LoaderContext);
  if (!context)
    throw new Error("loader context is consumed out of the provider");
  return context;
};

import { useAuth } from "@clerk/react";
import { useEffect } from "react";
import api from "../api/axios";

function AxiosProvider({ children }) {
  const { getToken, isLoaded, isSignedIn } = useAuth();

  useEffect(() => {
    if (!isLoaded) return;

    const interceptor = api.interceptors.request.use(
      async (config) => {
        if (isSignedIn) {
          const token = await getToken();

          console.log("TOKEN:", token);

          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        }

        return config;
      },
      (error) => Promise.reject(error)
    );

    return () => {
      api.interceptors.request.eject(interceptor);
    };
  }, [isLoaded, isSignedIn, getToken]);

  return children;
}

export default AxiosProvider;
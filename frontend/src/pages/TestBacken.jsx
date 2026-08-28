import { useEffect } from "react";
import api from "../api/axios";

function TestBackend() {
  useEffect(() => {
    const testBackend = async () => {
      try {
        const response = await api.get("/health");

        console.log(response.data);
      } catch (error) {
        console.error("Backend connection failed:", error);
      }
    };

    testBackend();
  }, []);

  return <h1>Testing Backend...</h1>;
}

export default TestBackend;
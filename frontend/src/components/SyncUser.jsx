import { useUser, useAuth } from "@clerk/react";
import { useEffect } from "react";
import api from "../api/axios";

function SyncUser() {
  const { user, isLoaded } = useUser();
  const { isSignedIn } = useAuth();

  useEffect(() => {
    if (!isLoaded || !isSignedIn || !user) {
      return;
    }

    const saveUser = async () => {
      try {
        console.log("Sending user to backend...");

        const response = await api.post("/users", {
          username: user.username,
        });

        console.log("User saved:", response.data);
      } catch (error) {
        console.error("Failed to save user:", error);
      }
    };

    saveUser();
  }, [isLoaded, isSignedIn, user]);

  return null;
}

export default SyncUser;
import { useClerk } from "@clerk/react";

function LogoutButton() {
  const { signOut } = useClerk();

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <button onClick={handleLogout}>
      Sign Out
    </button>
  );
}

export default LogoutButton;
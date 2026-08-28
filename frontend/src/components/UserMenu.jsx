import { UserButton } from "@clerk/react";

function UserMenu() {
  return (
    <div className="p-3 border-t border-gray-800">
      <UserButton />
    </div>
  );
}

export default UserMenu;
import { SignUp } from "@clerk/react";

function SignUpPage() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <SignUp
        routing="path"
        path="/"
        signInUrl="/sign-in"
        forceRedirectUrl="/"
      />
    </div>
  );
}

export default SignUpPage;
import { SignIn } from "@clerk/react";

function SignInPage() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <SignIn
        routing="path"
        path="/sign-in"
        signUpUrl="/"
        forceRedirectUrl="/"
      />
    </div>
  );
}

export default SignInPage;
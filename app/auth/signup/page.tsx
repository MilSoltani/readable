export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <form
        action={async (formData) => {
          "use server";
          const { signupAction } = await import("@/actions/signup.action");
          const name = formData.get("name") as string;
          const email = formData.get("email") as string;
          const password = formData.get("password") as string;
          await signupAction({ name, email, password });
        }}
        className="flex flex-col gap-4 w-80"
      >
        <h1 className="text-2xl font-bold text-center">Sign Up</h1>
        <input
          type="text"
          name="name"
          placeholder="Name"
          required
          className="px-4 py-2 border rounded"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className="px-4 py-2 border rounded"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          required
          minLength={8}
          className="px-4 py-2 border rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-primary text-primary-foreground rounded"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}

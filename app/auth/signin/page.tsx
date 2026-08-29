export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <form
        action={async (formData) => {
          "use server";
          const { signinAction } = await import("@/actions/signin.action");
          const email = formData.get("email") as string;
          const password = formData.get("password") as string;
          await signinAction({ email, password });
        }}
        className="flex flex-col gap-4 w-80"
      >
        <h1 className="text-2xl font-bold text-center">Login</h1>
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
          className="px-4 py-2 border rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-primary text-primary-foreground rounded"
        >
          Login
        </button>
      </form>
    </div>
  );
}

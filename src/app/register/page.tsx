import AuthForm from "@/src/components/auth/AuthForm";
import AuthShell from "@/src/components/auth/AuthShell";

export default function RegisterPage() {
  return (
    <AuthShell
      eyebrow="For individual students"
      title="Create your student account"
      intro="Learn at your own pace, with real hardware on your own desk."
      points={[
        "Free video tutorials",
        "Your own student dashboard",
        "A Brain Board Kit for individual students",
      ]}
    >
      <AuthForm mode="register" />
    </AuthShell>
  );
}

import AuthForm from "@/src/components/auth/AuthForm";
import AuthShell from "@/src/components/auth/AuthShell";

export default function LoginPage() {
  return (
    <AuthShell
      eyebrow="Student login"
      title="Welcome back"
      intro="Sign in to pick up your courses, projects and assignments where you left off."
      note="Demo: student@thantrajnana.com / Student@123"
    >
      <AuthForm mode="login" />
    </AuthShell>
  );
}

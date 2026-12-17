import AuthForm from "@/src/components/auth/AuthForm";
import AuthShell from "@/src/components/auth/AuthShell";

export default function LoginPage() {
  return (
    <AuthShell
      badge="👋 Student login"
      title={<>Welcome <span className="text-brand-yellow">back! ✨</span></>}
      intro="Sign in to pick up your courses, projects and assignments where you left off."
      points={["📚 Your courses", "🛠️ Your projects", "📝 Your assignments"]}
      note="Demo: student@thantrajnana.com / Student@123"
      messages={["Hi! I'm Chippy. Come on in!", "Let's build something today!", "Beep boop! 🎉", "That tickles!"]}
    >
      <AuthForm mode="login" />
    </AuthShell>
  );
}

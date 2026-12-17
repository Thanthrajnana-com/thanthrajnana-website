import AuthForm from "@/src/components/auth/AuthForm";
import AuthShell from "@/src/components/auth/AuthShell";

export default function RegisterPage() {
  return (
    <AuthShell
      badge="🎒 For individual students"
      title={<>Create your <span className="text-brand-yellow">student account ✨</span></>}
      intro="Learn at your own pace, with real hardware on your own desk."
      points={["🎬 Free video tutorials", "📊 Your own student dashboard", "📦 A Brain Board Kit for individual students"]}
      messages={["Hi! I'm Chippy. Join us!", "What will you build first?", "Beep boop! 🎉", "That tickles!"]}
    >
      <AuthForm mode="register" />
    </AuthShell>
  );
}

import { get_current_user_profile, getUserActiveSubscription } from "@/lib/auth";
import { DashboardShell } from "@/components/ui/DashboardShell";
import { DashboardHeader } from "@/components/ui/DashboardHeader";
import { StatCard } from "@/components/ui/StatCard";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionTitle } from "@/components/ui/SectionTitle";



export const dynamic = "force-dynamic";

export default async function StudentDashboardPage() {
  const profile = await get_current_user_profile();
  if (!profile) return null;

  // Fetch active subscription dynamically
  const sub = await getUserActiveSubscription(profile.id);
  const planType = sub ? "PREMIUM" : "FREE";

  return (
    <DashboardShell>
      {/* Dashboard Control Bar */}
      <DashboardHeader
        userEmail={profile.email}
        userRole="STUDENT"
        planType={planType}
        title="Scholar Command Center"
      />

      {/* Hero Welcome Banner */}
      <div className="mb-10 text-left">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 font-mono">
          Student Workspace
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mt-1">
          Namaste, {profile.full_name || "Scholar"}!
        </h1>
        <p className="text-sm text-zinc-400 mt-2 max-w-2xl leading-relaxed">
          Welcome back to your high-performance workspace. Let's prepare to ace your CBSE Computer Science & IT concepts today!
        </p>
      </div>

      {/* Gamification Stats Command Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <StatCard
          iconName="Flame"
          label="Learning Streak"
          value="5 Days Active"
          description="Keep the streak going to master concepts"
          accentColor="orange"
          delay={0.05}
        />
        <StatCard
          iconName="Award"
          label="AI Tutor Access"
          value={sub ? "Fully Unlocked" : "Basic Sandbox"}
          description={sub ? "All RAG models ready" : "Upgrade to unlock custom RAG"}
          accentColor="emerald"
          delay={0.1}
        />
        <StatCard
          iconName="Calendar"
          label="Subscription Status"
          value={sub?.expires_at ? new Date(sub.expires_at).toLocaleDateString() : "Free Tier"}
          description={sub ? "Active Premium Account" : "Access basic features"}
          accentColor="blue"
          delay={0.15}
        />
      </div>

      {/* Features Modules Sections */}
      <div className="flex flex-col gap-4">
        <SectionTitle
          title="Interactive Syllabus Modules"
          badge="Curriculum Mapped"
          description="Learn, practice code sandboxes, and quiz yourself using curriculum-specific modules customized for board exams."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            iconName="Sparkles"
            title="AI Personal Tutor"
            description="24/7 personalized chat tutor utilizing private RAG reference files to break down complex databases and networking concepts."
            href="/student/ai-tutor"
            locked={!sub}
            badge="Powered by RAG AI"
            buttonText="Launch Tutor"
            delay={0.2}
          />

          <FeatureCard
            iconName="Code"
            title="Coding Lab Sandbox"
            description="Practice writing and compiling Python exercises directly in your browser with instant syllabus checkpoint validation."
            href="/student/coding-lab"
            locked={false}
            badge="Interactive Terminal"
            buttonText="Open Playground"
            delay={0.25}
          />

          <FeatureCard
            iconName="BookOpen"
            title="Digital Syllabus Notes"
            description="Access handwritten guides, presentation decks, study planners, and high-yield question documents customized for your class level."
            href="/student/courses"
            locked={false}
            badge="CBSE Mapped"
            buttonText="Explore Syllabus"
            delay={0.3}
          />
        </div>
      </div>
    </DashboardShell>
  );
}

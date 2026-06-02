import { get_current_user_profile, getUserActiveSubscription } from "@/lib/auth";
import { DashboardShell } from "@/components/ui/DashboardShell";
import { DashboardHeader } from "@/components/ui/DashboardHeader";
import { StatCard } from "@/components/ui/StatCard";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionTitle } from "@/components/ui/SectionTitle";



export const dynamic = "force-dynamic";

export default async function TeacherDashboardPage() {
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
        userRole="TEACHER"
        planType={planType}
        title="Teacher Workspace Control"
      />

      {/* Greeting Banner */}
      <div className="mb-10 text-left">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 font-mono">
          Educator Control Center
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mt-1">
          Welcome, {profile.full_name || "Educator"}!
        </h1>
        <p className="text-sm text-zinc-400 mt-2 max-w-2xl leading-relaxed">
          Manage your lesson plans, configure reference files, and generate board-standard question papers for IT 402 and CS 083 class targets.
        </p>
      </div>

      {/* Telemetry Stats Rows */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <StatCard
          iconName="UserCheck"
          label="Verification Status"
          value="Verified Educator"
          description="Full school credentials approved"
          accentColor="emerald"
          delay={0.05}
        />
        <StatCard
          iconName="Sparkles"
          label="AI Teacher Suite"
          value={sub ? "Fully Unlocked" : "Basic Mode"}
          description={sub ? "Access to all generators" : "Upgrade to activate generators"}
          accentColor="purple"
          delay={0.1}
        />
        <StatCard
          iconName="Calendar"
          label="Access Plan Type"
          value={sub?.expires_at ? new Date(sub.expires_at).toLocaleDateString() : "Free Account"}
          description={sub ? "Premium Educator Access" : "Upgrade for full toolsets"}
          accentColor="blue"
          delay={0.15}
        />
      </div>

      {/* Feature Grid */}
      <div className="flex flex-col gap-4">
        <SectionTitle
          title="Smart Educator Tool Suite"
          badge="Productivity Boost"
          description="Leverage localized templates and advanced generators to automate lesson plans and exam sheet structures."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            iconName="Sparkles"
            title="Lesson Plan Generator"
            description="Generate granular, Bhagirath Public School formatted lesson plans based on CBSE subject chapters and date ranges."
            href="/teacher/lesson-plan-generator"
            locked={!sub}
            badge="BPS Format Mapped"
            buttonText="Generate Plan"
            delay={0.2}
          />

          <FeatureCard
            iconName="BookOpen"
            title="Question Paper Generator"
            description="Construct CBSE-aligned test papers and mock exams with customizable marking rubrics and solutions sheets."
            href="/teacher/question-paper-generator"
            locked={!sub}
            badge="IT 402 & CS 083 Ready"
            buttonText="Create Exam"
            delay={0.25}
          />

          <FeatureCard
            iconName="FileText"
            title="Reference Base Manager"
            description="Manage uploaded curriculum syllabus resources and student interaction context logs for personalized RAG assistance."
            href="/teacher/tools"
            locked={!sub}
            badge="RAG Manager"
            buttonText="Manage Files"
            delay={0.3}
          />
        </div>
      </div>
    </DashboardShell>
  );
}

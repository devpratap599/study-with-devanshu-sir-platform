import { get_current_user_profile } from "@/lib/auth";
import { DashboardShell } from "@/components/ui/DashboardShell";
import { DashboardHeader } from "@/components/ui/DashboardHeader";
import { StatCard } from "@/components/ui/StatCard";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionTitle } from "@/components/ui/SectionTitle";



export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const profile = await get_current_user_profile();

  return (
    <DashboardShell>
      {/* Dashboard Control Bar */}
      <DashboardHeader
        userEmail={profile?.email}
        userRole="ADMIN"
        planType="PREMIUM"
        title="Command Center Desk"
      />

      {/* Greeting Banner */}
      <div className="mb-10 text-left">
        <span className="text-xs font-bold uppercase tracking-widest text-purple-400 font-mono">
          Systems Operations Desk
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mt-1">
          Systems Administrator Console
        </h1>
        <p className="text-sm text-zinc-400 mt-2 max-w-2xl leading-relaxed">
          Manage system states, inspect registered accounts, assign subscriptions levels, and adjust global reference vectors.
        </p>
      </div>

      {/* System Health Telemetry Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-10">
        <StatCard
          iconName="Activity"
          label="System Health"
          value="Operational"
          description="Live status index normal"
          accentColor="emerald"
          delay={0.05}
        />
        <StatCard
          iconName="Database"
          label="Syllabus Vectors"
          value="48 Files"
          description="Vector store sync active"
          accentColor="purple"
          delay={0.1}
        />
        <StatCard
          iconName="Users"
          label="Total Users"
          value="184 Accounts"
          description="Registered profiles active"
          accentColor="blue"
          delay={0.15}
        />
        <StatCard
          iconName="CreditCard"
          label="Subscribers Count"
          value="32 Premiums"
          description="Teacher/Student active logs"
          accentColor="orange"
          delay={0.2}
        />
      </div>

      {/* Command Vault Navigation Section */}
      <div className="flex flex-col gap-4">
        <SectionTitle
          title="Systems Administration Vaults"
          badge="Secure Command Core"
          description="Supervise operations, coordinate security boundaries, toggle access privileges, and review execution logs."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FeatureCard
            iconName="Users"
            title="User & Role Administration"
            description="Toggle active flags, modify roles (STUDENT, TEACHER, ADMIN), grant premium subscriptions, and view profiles."
            href="/admin/users"
            locked={false}
            badge="Security Desk"
            buttonText="Open Admin Users Desk"
            delay={0.25}
          />

          <FeatureCard
            iconName="CreditCard"
            title="Billing & Subscriptions Vault"
            description="Track customer plans, activate subscription codes, and inspect transaction telemetry states."
            href="/admin/subscriptions"
            locked={false}
            badge="Telemetry pending sync"
            buttonText="Open Billing Vault"
            delay={0.3}
          />

          <FeatureCard
            iconName="Database"
            title="Reference Vault & RAG Storage"
            description="Direct storage operations, document indexing, vectors sync, and custom model weights updates."
            href="/admin/rag-documents"
            locked={false}
            badge="Vector Desk"
            buttonText="Manage Document base"
            delay={0.35}
          />

          <FeatureCard
            iconName="Activity"
            title="Usage Logs & Telemetry"
            description="Review server action requests count, tokens consumption logs, API metrics, and system diagnostic records."
            href="/admin/ai-usage"
            locked={false}
            badge="Log desk active"
            buttonText="Open Telemetry Vault"
            delay={0.4}
          />

          <FeatureCard
            iconName="MessageSquare"
            title="Support & Inquiry Tickets"
            description="Review contact requests, Class syllabus doubts, collaboration offerings, and mark tickets statuses."
            href="/admin/messages"
            locked={false}
            badge="Communications Active"
            buttonText="Open Messages Desk"
            delay={0.45}
          />
        </div>
      </div>
    </DashboardShell>
  );
}

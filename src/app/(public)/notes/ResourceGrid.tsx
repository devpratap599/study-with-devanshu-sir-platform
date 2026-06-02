"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Lock, 
  ArrowRight, 
  FileText, 
  ArrowDownToLine, 
  Loader2 
} from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { getResourceSignedUrl, type ResourceItem } from "@/lib/actions/resources";

interface ResourceGridProps {
  initialResources: ResourceItem[];
  activeGrade: string;
  activeType: string;
}

export function ResourceGrid({ initialResources, activeGrade, activeType }: ResourceGridProps) {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Filter notes client-side based on search params
  const filtered = initialResources.filter(res => {
    const matchesGrade = activeGrade === "all" || res.class_level === activeGrade;
    
    let matchesType = true;
    if (activeType === "free") {
      matchesType = !res.is_premium;
    } else if (activeType === "premium") {
      matchesType = res.is_premium;
    }
    
    return matchesGrade && matchesType;
  });

  const handleDownload = async (resourceId: string) => {
    setDownloadingId(resourceId);
    setError(null);

    try {
      const res = await getResourceSignedUrl(resourceId);
      if (res.success && res.url) {
        window.open(res.url, "_blank");
      } else {
        setError(res.error || "Failed to fetch download link.");
      }
    } catch (err) {
      setError("Failed to establish server connection.");
    } finally {
      setDownloadingId(null);
    }
  };

  const getGradeLabel = (level: string | null) => {
    if (level === "class-9") return "Class 9 IT";
    if (level === "class-10") return "Class 10 IT";
    if (level === "class-11") return "Class 11 CS";
    if (level === "class-12") return "Class 12 CS";
    return "Syllabus Notes";
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {error && (
        <div className="bg-red-50 text-red-600 border border-red-200 rounded-xl p-3.5 text-xs font-semibold leading-normal max-w-4xl mx-auto w-full animate-fadeIn mb-2">
          ⚠️ {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.length > 0 ? (
          filtered.map((res, idx) => (
            <GlassPanel key={res.id} hoverGlow className="flex flex-col justify-between border-zinc-200/80 shadow-md">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                    {getGradeLabel(res.class_level)}
                  </span>
                  <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                    res.is_premium 
                      ? "bg-amber-500/10 border border-amber-500/25 text-amber-600" 
                      : "bg-emerald-500/10 border border-emerald-500/25 text-emerald-600"
                  }`}>
                    {res.is_premium ? "Premium" : "Free"}
                  </span>
                </div>
                
                <h3 className="text-base sm:text-lg font-bold text-zinc-900 leading-snug flex items-center gap-2">
                  {res.is_premium && <Lock className="w-4 h-4 text-amber-500 shrink-0" />}
                  {res.title}
                </h3>
                
                {res.desc && (
                  <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                    {res.desc}
                  </p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between gap-3">
                {res.is_premium ? (
                  <button
                    onClick={() => handleDownload(res.id)}
                    disabled={downloadingId !== null}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-amber-500 text-zinc-950 hover:bg-amber-400 rounded-xl text-xs font-bold transition-all shadow-sm disabled:opacity-50 cursor-pointer"
                  >
                    {downloadingId === res.id ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Fetching Link...
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        Download Premium PDF
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    onClick={() => handleDownload(res.id)}
                    disabled={downloadingId !== null}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-zinc-900 text-white hover:bg-zinc-800 rounded-xl text-xs font-bold transition-all shadow-sm disabled:opacity-50 cursor-pointer"
                  >
                    {downloadingId === res.id ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Fetching...
                      </>
                    ) : (
                      <>
                        <ArrowDownToLine className="w-3.5 h-3.5 text-emerald-400" />
                        Download Free Note
                      </>
                    )}
                  </button>
                )}
              </div>
            </GlassPanel>
          ))
        ) : (
          <div className="col-span-full text-center py-16 bg-zinc-50/50 border border-zinc-200 border-dashed rounded-3xl">
            <FileText className="w-12 h-12 text-zinc-300 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-zinc-950">No notes match filters</h3>
            <p className="text-xs text-zinc-500 mt-1">Select other class levels or tiers above.</p>
            <Link href="/notes" className="inline-block mt-4 text-xs font-extrabold text-emerald-600 hover:text-emerald-500">
              Clear Filters
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

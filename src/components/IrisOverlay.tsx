"use client";

export function IrisOverlay() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden mix-blend-screen opacity-20" aria-hidden="true">
      <div className="absolute top-[-10%] right-[-10%] w-[50%] max-w-[600px] aspect-square bg-surface-tint blur-[140px] rounded-full animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-[-20%] left-[-10%] w-[60%] max-w-[800px] aspect-square bg-tertiary-container blur-[160px] rounded-full animate-pulse" style={{ animationDuration: '12s', animationDelay: '2s' }} />
    </div>
  );
}

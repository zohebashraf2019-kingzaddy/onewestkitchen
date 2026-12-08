import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Restaurant Dashboard",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#f4f1e8] text-char">{children}</div>;
}

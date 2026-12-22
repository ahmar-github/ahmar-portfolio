import "./globals.css";
import ClickRipple from "@/components/ClickRipple";
import CursorGlow from "@/components/CursorGlow";

export const metadata = {
  title: "Ahmar Mehmood — Software Engineer | AI/ML & Backend Developer",
  description:
    "Portfolio of Ahmar Mehmood — Backend Engineer and AI/ML specialist building Django/FastAPI systems, multi-agent LLM workflows, and computer vision pipelines.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-navy-950 text-slate-100 antialiased">
        {children}
        <ClickRipple />
        <CursorGlow />
      </body>
    </html>
  );
}

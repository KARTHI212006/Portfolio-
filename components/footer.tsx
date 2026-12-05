import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-edge bg-void">
      <div className="frame flex flex-col gap-4 py-8 text-sm text-dim sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.title}
        </p>
        <p className="font-mono text-xs">Designed & built by me · Next.js · GSAP</p>
        <a href="#top" className="link-u w-fit text-text">Back to top ↑</a>
      </div>
    </footer>
  );
}

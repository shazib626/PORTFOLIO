import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left">
        <p className="font-mono text-xs text-ink-faint">
          © {new Date().getFullYear()} {profile.displayName}. Built from scratch.
        </p>
        <p className="font-mono text-xs text-ink-faint">{profile.location}</p>
      </div>
    </footer>
  );
}

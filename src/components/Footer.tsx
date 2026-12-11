import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-bold">
            {profile.nameKo} <span className="font-normal text-muted">{profile.name}</span>
          </p>
          <p className="mt-1 text-sm text-muted">© 2026 Bae Hee Ji. All rights reserved.</p>
        </div>
        <div className="flex gap-5 text-sm font-semibold">
          <a href={`mailto:${profile.email}`} className="text-muted hover:text-accent">
            {profile.email}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-muted hover:text-accent">
            GitHub
          </a>
          <a href={profile.blog} target="_blank" rel="noreferrer" className="text-muted hover:text-accent">
            Blog
          </a>
        </div>
      </div>
    </footer>
  );
}

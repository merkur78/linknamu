import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative flex flex-1 justify-center overflow-hidden bg-[#fafaf9] px-6 pt-20 pb-10 sm:pt-28 dark:bg-[#0b0b0c]">
      {/* 은은한 배경 광원 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(16,185,129,0.14),transparent)] blur-2xl dark:bg-[radial-gradient(closest-side,rgba(16,185,129,0.18),transparent)]"
      />

      <div className="relative flex w-full max-w-[420px] flex-col items-center">
        <div className="animate-fade-up">
          <ProfileHeader
            name={profile.name}
            bio={profile.bio}
            image={profile.image}
          />
        </div>

        <ul className="mt-12 flex w-full flex-col gap-3">
          {profile.links.map((link, i) => (
            <li
              key={link.id}
              className="animate-fade-up"
              style={{ animationDelay: `${120 + i * 70}ms` }}
            >
              <LinkCard link={link} />
            </li>
          ))}
        </ul>

        <footer className="mt-auto pt-20 text-[11px] font-medium tracking-[0.2em] text-neutral-400 uppercase dark:text-neutral-600">
          Linknamu
        </footer>
      </div>
    </main>
  );
}

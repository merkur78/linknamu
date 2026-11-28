import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex flex-1 justify-center bg-neutral-50 px-5 py-12 sm:py-20 dark:bg-neutral-950">
      <div className="flex w-full max-w-md flex-col items-center">
        <ProfileHeader
          name={profile.name}
          bio={profile.bio}
          image={profile.image}
        />

        <ul className="mt-10 flex w-full flex-col gap-3">
          {profile.links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>

        <footer className="mt-12 text-xs text-neutral-400">
          링크나무 🌳
        </footer>
      </div>
    </main>
  );
}

import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative size-28 overflow-hidden rounded-full bg-emerald-100 ring-4 ring-white shadow-md sm:size-36 dark:bg-emerald-900 dark:ring-neutral-800">
        {image ? (
          <Image
            src={image}
            alt={`${name} 프로필 사진`}
            fill
            sizes="(min-width: 640px) 144px, 112px"
            className="object-cover"
            priority
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center text-4xl font-semibold text-emerald-700 sm:text-5xl dark:text-emerald-200"
          >
            {name.slice(0, 1)}
          </span>
        )}
      </div>

      <h1 className="mt-5 text-xl font-bold tracking-tight sm:text-2xl">
        {name}
      </h1>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400">
        {bio}
      </p>
    </header>
  );
}

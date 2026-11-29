import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full bg-gradient-to-b from-neutral-200 to-neutral-100 p-1 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] dark:from-neutral-700 dark:to-neutral-900">
        <div className="relative size-24 overflow-hidden rounded-full bg-neutral-900 sm:size-28 dark:bg-neutral-100">
          {image ? (
            <Image
              src={image}
              alt={`${name} 프로필 사진`}
              fill
              sizes="(min-width: 640px) 112px, 96px"
              className="object-cover"
              priority
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-full w-full items-center justify-center text-3xl font-medium text-white sm:text-4xl dark:text-neutral-900"
            >
              {name.slice(0, 1)}
            </span>
          )}
        </div>
      </div>

      <h1 className="mt-6 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
        {name}
      </h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-neutral-500 dark:text-neutral-400">
        {bio}
      </p>
    </header>
  );
}

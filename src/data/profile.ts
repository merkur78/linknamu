export type LinkItem = {
  id: string;
  title: string;
  url: string;
  description?: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로 (예: "/profile.jpg"). 없으면 이니셜 아바타를 표시합니다. */
  image?: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "윤동욱",
  bio: "LG CNS의 팀장",
  image: "/ydw.png",
  links: [
    {
      id: "github",
      title: "GitHub",
      url: "https://github.com/merkur78",
      description: "코드와 프로젝트",
    },
    {
      id: "blog",
      title: "블로그",
      url: "https://blog.naver.com/merkur",
      description: "개발과 일에 대한 기록",
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      url: "https://www.linkedin.com/in/dongwook-yoon-1585b8187/",
      description: "경력과 네트워크",
    },
  ],
};

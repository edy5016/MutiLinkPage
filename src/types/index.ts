export interface Profile {
  name: string;
  bio: string;
  image: string; // Base64
}

export interface Theme {
  backgroundColor: string;
  buttonColor: string;
  textColor: string;
}

export interface LinkItem {
  id: string;
  title: string;
  url: string;
  isActive: boolean;
  clickCount: number;
}

export interface AppData {
  profile: Profile;
  theme: Theme;
  links: LinkItem[];
}

export const DEFAULT_THEME: Theme = {
  backgroundColor: '#f3f4f6', // gray-100
  buttonColor: '#3b82f6', // blue-500
  textColor: '#1f2937', // gray-800
};

export const DEFAULT_PROFILE: Profile = {
  name: '홍길동',
  bio: '환영합니다! 나만의 멀티링크를 만들어보세요.',
  image: '',
};

export const DEFAULT_LINKS: LinkItem[] = [
  { id: '1', title: '내 포트폴리오', url: 'https://example.com', isActive: true, clickCount: 0 },
  { id: '2', title: 'GitHub', url: 'https://github.com', isActive: true, clickCount: 0 },
];

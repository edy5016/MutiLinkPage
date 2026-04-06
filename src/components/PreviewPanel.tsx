import type { Profile, Theme, LinkItem } from '../types';

interface PreviewPanelProps {
  profile: Profile;
  theme: Theme;
  links: LinkItem[];
  setLinks: (l: LinkItem[]) => void;
}

export default function PreviewPanel({ profile, theme, links, setLinks }: PreviewPanelProps) {
  return (
    <>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
        <h1 className="text-9xl font-black tracking-widest text-white">PREVIEW</h1>
      </div>
      <div className="w-[375px] h-[812px] rounded-[3rem] border-[14px] border-black bg-white overflow-hidden shadow-2xl relative z-10 transition-colors duration-500"
           style={{ backgroundColor: theme.backgroundColor }}>
        {/* Notch mock */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl"></div>

        <div className="w-full h-full pt-16 p-6 flex flex-col items-center overflow-y-auto no-scrollbar"
             style={{ color: theme.textColor }}>
          
          {/* Profile Section */}
          <div className="w-24 h-24 rounded-full bg-gray-200 mb-4 overflow-hidden border-4 shadow-md transition-all duration-300" 
               style={{ borderColor: theme.buttonColor }}>
            {profile.image ? (
              <img src={profile.image} alt="Profile" className="w-full h-full object-cover animate-fade-in" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No Image</div>
            )}
          </div>
          <h1 className="text-xl font-bold mb-2 text-center transition-colors break-words w-full">{profile.name || 'Your Name'}</h1>
          <p className="text-sm text-center mb-8 opacity-80 break-words w-full px-2">{profile.bio}</p>

          {/* Links Section */}
          <div className="w-full space-y-4 flex flex-col pb-8">
            {links.filter(l => l.isActive).map(link => (
              <a
                key={link.id}
                href={link.url.startsWith('http') ? link.url : `https://${link.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-full py-4 px-6 rounded-2xl flex items-center justify-center text-center font-medium transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] shadow-md hover:shadow-lg"
                style={{ backgroundColor: theme.buttonColor, color: '#ffffff' }}
                onClick={() => {
                  const updated = links.map(l => l.id === link.id ? { ...l, clickCount: l.clickCount + 1 } : l);
                  setLinks(updated);
                }}
              >
                {link.title || 'Untitled Link'}
                <span className="absolute right-4 text-xs opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 px-2 py-1 rounded-md">
                  클릭 {link.clickCount}
                </span>
              </a>
            ))}
            {links.filter(l => l.isActive).length === 0 && (
              <div className="text-center text-sm opacity-50 mt-10">
                표시할 링크가 없습니다.
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

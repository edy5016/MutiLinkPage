import { useLocalStorage } from './hooks/useLocalStorage';
import { DEFAULT_PROFILE, DEFAULT_THEME, DEFAULT_LINKS } from './types';
import type { Profile, Theme, LinkItem } from './types';
import EditorPanel from './components/EditorPanel';
import PreviewPanel from './components/PreviewPanel';

function App() {
  const [profile, setProfile] = useLocalStorage<Profile>('ll-profile', DEFAULT_PROFILE);
  const [theme, setTheme] = useLocalStorage<Theme>('ll-theme', DEFAULT_THEME);
  const [links, setLinks] = useLocalStorage<LinkItem[]>('ll-links', DEFAULT_LINKS);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-950 text-white font-sans selection:bg-blue-500/30">
      {/* Editor Panel 40% */}
      <div className="w-[40%] min-w-[400px] h-full border-r border-gray-800 bg-gray-900 flex flex-col shadow-2xl z-20">
        <EditorPanel 
          profile={profile} setProfile={setProfile}
          theme={theme} setTheme={setTheme}
          links={links} setLinks={setLinks}
        />
      </div>
      
      {/* Preview Panel 60% */}
      <div className="flex-1 h-full bg-gray-950 flex items-center justify-center p-8 relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gray-800 via-gray-950 to-black">
        <PreviewPanel profile={profile} theme={theme} links={links} setLinks={setLinks} />
      </div>
    </div>
  )
}

export default App;

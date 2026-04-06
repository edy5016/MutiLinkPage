import React from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Upload, Plus, Download, UploadCloud } from 'lucide-react';
import type { Profile, Theme, LinkItem } from '../types';
import { SortableLinkItem } from './SortableLinkItem';

interface EditorPanelProps {
  profile: Profile;
  setProfile: (p: Profile) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  links: LinkItem[];
  setLinks: (l: LinkItem[]) => void;
}

export default function EditorPanel({ profile, setProfile, theme, setTheme, links, setLinks }: EditorPanelProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = links.findIndex(l => l.id === active.id);
      const newIndex = links.findIndex(l => l.id === over.id);
      setLinks(arrayMove(links, oldIndex, newIndex));
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 1024 * 1024) {
      alert("이미지 파일 크기는 1MB를 초과할 수 없습니다.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setProfile({ ...profile, image: event.target?.result as string });
    };
    reader.readAsDataURL(file);
  };

  const addNewLink = () => {
    const newLink: LinkItem = {
      id: Date.now().toString(),
      title: '새 링크',
      url: '',
      isActive: true,
      clickCount: 0
    };
    setLinks([...links, newLink]);
  };

  const updateLink = (id: string, partial: Partial<LinkItem>) => {
    setLinks(links.map(l => l.id === id ? { ...l, ...partial } : l));
  };

  const removeLink = (id: string) => {
    setLinks(links.filter(l => l.id !== id));
  };

  const exportData = () => {
    const data = { profile, theme, links };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'local-linker-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data.profile) setProfile(data.profile);
        if (data.theme) setTheme(data.theme);
        if (data.links) setLinks(data.links);
      } catch (err) {
        alert("잘못된 백업 파일 형식입니다.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">설정 패널</h2>
        <div className="flex gap-2">
          <label className="cursor-pointer bg-gray-800 hover:bg-gray-700 text-sm px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 group">
            <UploadCloud size={16} className="text-gray-400 group-hover:text-white" />
            <input type="file" accept=".json" className="hidden" onChange={importData} />
            <span className="hidden sm:inline">Import</span>
          </label>
          <button onClick={exportData} className="bg-gray-800 hover:bg-gray-700 text-sm px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 group">
            <Download size={16} className="text-gray-400 group-hover:text-white" />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>
      
      {/* Profile Section */}
      <section className="space-y-4">
        <h3 className="text-xl font-semibold border-b border-gray-800 pb-2 flex items-center gap-2">
          <span className="w-1.5 h-5 bg-blue-500 rounded-full block"></span>프로필 정보
        </h3>
        
        {/* Image Upload */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gray-800 border-2 border-gray-700 overflow-hidden flex-shrink-0 relative group">
            {profile.image ? (
              <img src={profile.image} alt="Profile preview" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-xs text-gray-500">None</div>
            )}
            <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity">
              <Upload size={16} className="text-white" />
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </label>
          </div>
          <div className="text-sm">
            <p className="font-medium">프로필 이미지</p>
            <p className="text-xs text-gray-500 mt-1">1MB 이하의 이미지 파일 권장</p>
          </div>
        </div>

        <div>
          <label className="block text-sm mb-1.5 text-gray-400">이름</label>
          <input 
            className="w-full bg-gray-800/50 border border-gray-700 focus:bg-gray-800 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-all font-medium placeholder-gray-600"
            placeholder="이름을 입력하세요"
            value={profile.name}
            onChange={e => setProfile({...profile, name: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm mb-1.5 text-gray-400">소개글 (Bio)</label>
          <textarea 
            className="w-full bg-gray-800/50 border border-gray-700 focus:bg-gray-800 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-all resize-none h-24 placeholder-gray-600 leading-relaxed"
            placeholder="자신을 소개해보세요"
            value={profile.bio}
            onChange={e => setProfile({...profile, bio: e.target.value})}
          />
        </div>
      </section>

      {/* Theme Section */}
      <section className="space-y-4">
        <h3 className="text-xl font-semibold border-b border-gray-800 pb-2 flex items-center gap-2">
          <span className="w-1.5 h-5 bg-indigo-500 rounded-full block"></span>테마 색상
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-800/50 p-3 rounded-xl border border-gray-800">
            <label className="block text-xs mb-2 text-gray-400 uppercase tracking-wider">Background</label>
            <div className="flex items-center gap-3">
              <input type="color" className="w-8 h-8 rounded shrink-0 cursor-pointer border-0 p-0" value={theme.backgroundColor} onChange={e => setTheme({...theme, backgroundColor: e.target.value})} />
              <span className="text-xs text-gray-300 font-mono">{theme.backgroundColor}</span>
            </div>
          </div>
          <div className="bg-gray-800/50 p-3 rounded-xl border border-gray-800">
            <label className="block text-xs mb-2 text-gray-400 uppercase tracking-wider">Button</label>
            <div className="flex items-center gap-3">
              <input type="color" className="w-8 h-8 rounded shrink-0 cursor-pointer border-0 p-0" value={theme.buttonColor} onChange={e => setTheme({...theme, buttonColor: e.target.value})} />
              <span className="text-xs text-gray-300 font-mono">{theme.buttonColor}</span>
            </div>
          </div>
          <div className="bg-gray-800/50 p-3 rounded-xl border border-gray-800">
            <label className="block text-xs mb-2 text-gray-400 uppercase tracking-wider">Text</label>
            <div className="flex items-center gap-3">
              <input type="color" className="w-8 h-8 rounded shrink-0 cursor-pointer border-0 p-0" value={theme.textColor} onChange={e => setTheme({...theme, textColor: e.target.value})} />
              <span className="text-xs text-gray-300 font-mono">{theme.textColor}</span>
            </div>
          </div>
        </div>
      </section>
      
      {/* Links Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-gray-800 pb-2">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <span className="w-1.5 h-5 bg-teal-500 rounded-full block"></span>링크 관리
          </h3>
          <button onClick={addNewLink} className="bg-blue-600 hover:bg-blue-500 text-white text-sm px-4 py-2 rounded-xl transition-colors flex items-center gap-1 shadow-lg shadow-blue-500/20 active:scale-95">
            <Plus size={16} /> <span>추가</span>
          </button>
        </div>
        
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={links} strategy={verticalListSortingStrategy}>
            <div className="space-y-3 pb-10">
              {links.map(link => (
                <SortableLinkItem key={link.id} link={link} updateLink={updateLink} removeLink={removeLink} />
              ))}
              {links.length === 0 && (
                <div className="p-8 border border-dashed border-gray-700 bg-gray-800/30 rounded-2xl text-center text-sm text-gray-400">
                  우측 상단의 '+ 추가' 버튼을 눌러 링크를 등록해보세요.
                </div>
              )}
            </div>
          </SortableContext>
        </DndContext>
      </section>

    </div>
  );
}

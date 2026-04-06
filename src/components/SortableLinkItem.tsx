import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2, Edit2, Check } from 'lucide-react';
import type { LinkItem } from '../types';

interface Props {
  link: LinkItem;
  updateLink: (id: string, partial: Partial<LinkItem>) => void;
  removeLink: (id: string) => void;
}

export function SortableLinkItem({ link, updateLink, removeLink }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: link.id });
  const [isEditing, setIsEditing] = React.useState(false);
  
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    ...(isDragging ? { zIndex: 50, position: 'relative' as const } : {}),
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className={`flex items-center gap-3 p-4 rounded-xl border ${isDragging ? 'border-blue-500 bg-gray-800 scale-[1.02] shadow-2xl z-50' : 'border-gray-700 bg-gray-900 shadow-sm'} transition-all`}
    >
      <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-gray-500 hover:text-gray-300 p-2 -ml-2 rounded flex-shrink-0">
        <GripVertical size={20} />
      </div>

      <div className="flex-1 space-y-2 overflow-hidden pr-2">
        {isEditing ? (
          <>
            <input 
              className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-1.5 text-sm outline-none focus:border-blue-500 transition-colors"
              value={link.title}
              onChange={e => updateLink(link.id, { title: e.target.value })}
              placeholder="링크 제목"
            />
            <input 
              className="w-full bg-gray-800 border border-gray-600 rounded-md px-3 py-1.5 text-sm outline-none focus:border-blue-500 transition-colors"
              value={link.url}
              onChange={e => updateLink(link.id, { url: e.target.value })}
              placeholder="https://"
            />
          </>
        ) : (
          <>
            <p className="font-semibold truncate">{link.title || 'Untitled Link'}</p>
            <p className="text-xs text-gray-400 truncate opacity-80">{link.url || 'No URL'}</p>
          </>
        )}
      </div>

      <div className="flex flex-col gap-3 items-center justify-center flex-shrink-0">
        <label className="flex items-center cursor-pointer group">
          <div className="relative">
            <input type="checkbox" className="sr-only" checked={link.isActive} onChange={(e) => updateLink(link.id, { isActive: e.target.checked })} />
            <div className={`block w-10 h-6 rounded-full transition-colors ${link.isActive ? 'bg-blue-500' : 'bg-gray-700 group-hover:bg-gray-600'}`}></div>
            <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${link.isActive ? 'transform translate-x-4' : ''}`}></div>
          </div>
        </label>

        <div className="flex gap-2">
          <button onClick={() => setIsEditing(!isEditing)} className={`p-1.5 rounded-md transition-colors ${isEditing ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30' : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700'}`}>
            {isEditing ? <Check size={16} /> : <Edit2 size={16} />}
          </button>
          <button onClick={() => removeLink(link.id)} className="p-1.5 rounded-md transition-colors bg-gray-800 text-gray-400 hover:text-red-400 hover:bg-red-500/10">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

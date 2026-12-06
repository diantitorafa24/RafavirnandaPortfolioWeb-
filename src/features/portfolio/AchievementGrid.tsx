import { useState } from 'react';
import { Award } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { achievementsData } from '@/data/certificatesData';
import type { AchievementItem } from '@/types/portfolio.types';

function AchievementCard({
  item,
  onSelect,
}: {
  item: AchievementItem;
  onSelect: (item: AchievementItem) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="group text-left bg-[#0B1120]/80 backdrop-blur-md border border-white/10 hover:border-blue-400/40 rounded-2xl overflow-hidden flex flex-col transition-all"
    >
      <div className="w-full aspect-[16/10] bg-slate-900/80 border-b border-white/5 overflow-hidden">
        {!imgError ? (
          <img
            src={item.imageUrl}
            alt={item.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 to-[#070D1F]">
            <Award className="w-8 h-8 text-blue-400/75" />
            <span className="font-mono text-[11px] text-slate-500">{item.year}</span>
          </div>
        )}
      </div>

      <div className="p-5 space-y-2">
        <p className="font-display font-semibold text-base text-slate-100 group-hover:text-blue-300 transition-colors">
          {item.title}
        </p>
        <p className="text-xs text-blue-400 font-mono">
          {item.organizer} &bull; {item.year}
        </p>
        <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
      </div>
    </button>
  );
}

/**
 * Grid of achievements with graceful image fallback and preview modal.
 */
export function AchievementGrid() {
  const [selected, setSelected] = useState<AchievementItem | null>(null);
  const [modalImgError, setModalImgError] = useState(false);

  if (achievementsData.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#0B1120]/60 p-10 text-center text-sm text-slate-400">
        Belum ada pencapaian yang ditambahkan.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievementsData.map((item) => (
          <AchievementCard
            key={item.id}
            item={item}
            onSelect={(entry) => {
              setModalImgError(false);
              setSelected(entry);
            }}
          />
        ))}
      </div>

      <Modal isOpen={selected !== null} onClose={() => setSelected(null)} title={selected?.title ?? ''}>
        {selected && (
          <div className="space-y-4">
            {!modalImgError ? (
              <img
                src={selected.imageUrl}
                alt={selected.title}
                onError={() => setModalImgError(true)}
                className="w-full rounded-xl border border-white/10"
              />
            ) : (
              <div className="aspect-[16/10] rounded-xl border border-white/10 bg-slate-900 flex flex-col items-center justify-center gap-2 text-slate-400">
                <Award className="w-10 h-10 text-blue-400" />
                <span className="text-xs font-mono">Gambar dokumentasi belum diunggah</span>
              </div>
            )}
            <p className="text-xs font-mono text-blue-400">
              {selected.organizer} &bull; {selected.year}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">{selected.description}</p>
          </div>
        )}
      </Modal>
    </>
  );
}

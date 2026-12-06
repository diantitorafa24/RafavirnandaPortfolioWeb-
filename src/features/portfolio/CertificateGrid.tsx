import { useState } from 'react';
import { ExternalLink, FileBadge2 } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { certificatesData } from '@/data/certificatesData';
import type { CertificateItem } from '@/types/portfolio.types';

function CertificateCard({
  cert,
  onSelect,
}: {
  cert: CertificateItem;
  onSelect: (cert: CertificateItem) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(cert)}
      className="group text-left bg-[#0B1120]/80 backdrop-blur-md border border-white/10 hover:border-blue-400/40 rounded-2xl overflow-hidden flex flex-col transition-all"
    >
      <div className="w-full aspect-[16/10] bg-slate-900/80 border-b border-white/5 overflow-hidden">
        {!imgError ? (
          <img
            src={cert.imageUrl}
            alt={cert.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 to-[#070D1F]">
            <FileBadge2 className="w-8 h-8 text-blue-400/75" />
            <span className="font-mono text-[11px] text-slate-500">{cert.issueDate}</span>
          </div>
        )}
      </div>

      <div className="p-5 space-y-1.5">
        <p className="font-display font-semibold text-base text-slate-100 group-hover:text-blue-300 transition-colors">
          {cert.title}
        </p>
        <p className="text-xs text-slate-400">
          {cert.issuer} &bull; {cert.issueDate}
        </p>
      </div>
    </button>
  );
}

/**
 * Grid of certificates with image fallback and lightbox modal preview.
 */
export function CertificateGrid() {
  const [selected, setSelected] = useState<CertificateItem | null>(null);
  const [modalImgError, setModalImgError] = useState(false);

  if (certificatesData.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#0B1120]/60 p-10 text-center text-sm text-slate-400">
        Belum ada sertifikat yang ditambahkan.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificatesData.map((cert) => (
          <CertificateCard
            key={cert.id}
            cert={cert}
            onSelect={(item) => {
              setModalImgError(false);
              setSelected(item);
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
                <FileBadge2 className="w-10 h-10 text-blue-400" />
                <span className="text-xs font-mono">Gambar sertifikat belum diunggah</span>
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-300">
                {selected.issuer} &bull; {selected.issueDate}
              </p>
              {selected.credentialUrl && (
                <a
                  href={selected.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300"
                >
                  <span>Lihat Kredensial</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

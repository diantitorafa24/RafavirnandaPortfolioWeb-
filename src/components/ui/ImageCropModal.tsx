import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Check, Crop, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';

export type CropAspectPreset = 'original' | '1:1' | '4:5' | '16:10' | '16:9';

interface ImageCropModalProps {
  file: File | null;
  defaultAspect?: CropAspectPreset;
  onCancel: () => void;
  onConfirm: (croppedFile: File) => void;
}

const ASPECT_OPTIONS: Array<{ id: CropAspectPreset; label: string; ratio: number | null }> = [
  { id: 'original', label: 'Asli', ratio: null },
  { id: '1:1', label: '1:1', ratio: 1 },
  { id: '4:5', label: '4:5', ratio: 4 / 5 },
  { id: '16:10', label: '16:10', ratio: 16 / 10 },
  { id: '16:9', label: '16:9', ratio: 16 / 9 },
];

/**
 * Interactive image crop modal with aspect ratio presets, zoom slider, and pointer drag-to-pan.
 * Preserves PNG transparency when the source file is PNG.
 */
export function ImageCropModal({
  file,
  defaultAspect = 'original',
  onCancel,
  onConfirm,
}: ImageCropModalProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number }>({ w: 1, h: 1 });
  const [aspect, setAspect] = useState<CropAspectPreset>(defaultAspect);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [processing, setProcessing] = useState(false);

  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  useEffect(() => {
    setAspect(defaultAspect);
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file, defaultAspect]);

  const activeRatio =
    ASPECT_OPTIONS.find((opt) => opt.id === aspect)?.ratio ?? naturalSize.w / naturalSize.h;

  const handleReset = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setOffset({
      x: dragRef.current.origX + dx,
      y: dragRef.current.origY + dy,
    });
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragRef.current.active) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      dragRef.current.active = false;
    }
  };

  const handleConfirm = async () => {
    if (!file || !imgRef.current || !frameRef.current) return;
    setProcessing(true);
    try {
      const img = imgRef.current;
      const frameRect = frameRef.current.getBoundingClientRect();
      const imgRect = img.getBoundingClientRect();

      const scaleX = img.naturalWidth / imgRect.width;
      const scaleY = img.naturalHeight / imgRect.height;

      const sx = (frameRect.left - imgRect.left) * scaleX;
      const sy = (frameRect.top - imgRect.top) * scaleY;
      const sWidth = frameRect.width * scaleX;
      const sHeight = frameRect.height * scaleY;

      const maxDim = 1600;
      const outScale = Math.min(1, maxDim / Math.max(sWidth, sHeight));
      const outW = Math.max(1, Math.round(sWidth * outScale));
      const outH = Math.max(1, Math.round(sHeight * outScale));

      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        onConfirm(file);
        return;
      }

      const isPng = file.type === 'image/png';
      if (!isPng) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, outW, outH);
      }

      ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, outW, outH);

      const outType = isPng ? 'image/png' : 'image/jpeg';
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, outType, isPng ? undefined : 0.92)
      );

      if (!blob) {
        onConfirm(file);
        return;
      }

      const baseName = file.name.replace(/\.[^.]+$/, '');
      const ext = isPng ? 'png' : 'jpg';
      const croppedFile = new File([blob], `${baseName}-cropped.${ext}`, { type: outType });
      onConfirm(croppedFile);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <Modal
      isOpen={file !== null}
      onClose={onCancel}
      title="Potong & Sesuaikan Foto"
      maxWidthClass="max-w-xl"
    >
      <div className="space-y-4">
        {/* Aspect Ratio Presets */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {ASPECT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setAspect(opt.id);
                  setOffset({ x: 0, y: 0 });
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                  aspect === opt.id
                    ? 'bg-[#F97316] text-white border-[#F97316]'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-text-secondary hover:text-[#0B1D39] dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-xs font-semibold text-text-secondary hover:text-[#F97316] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        {/* Interactive Crop Stage */}
        <div className="w-full bg-slate-100 dark:bg-slate-950 rounded-2xl p-4 flex items-center justify-center border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div
            ref={frameRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{ aspectRatio: String(activeRatio) }}
            className="relative w-full max-h-[340px] max-w-[440px] overflow-hidden rounded-xl border-2 border-[#F97316] bg-slate-200 dark:bg-slate-900 cursor-grab active:cursor-grabbing select-none touch-none flex items-center justify-center"
          >
            {previewUrl && (
              <img
                ref={imgRef}
                src={previewUrl}
                alt="Preview crop"
                draggable={false}
                onLoad={(e) => {
                  const target = e.currentTarget;
                  setNaturalSize({
                    w: target.naturalWidth || 1,
                    h: target.naturalHeight || 1,
                  });
                }}
                style={{
                  transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
                }}
                className="w-full h-full object-cover pointer-events-none select-none transition-transform duration-75"
              />
            )}

            {/* Rule-of-thirds overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3"
            >
              {Array.from({ length: 9 }).map((_, idx) => (
                <div key={idx} className="border border-white/20" />
              ))}
            </div>
          </div>
        </div>

        {/* Zoom Slider */}
        <div className="flex items-center gap-3 px-1">
          <ZoomOut className="w-4 h-4 text-text-secondary shrink-0" />
          <input
            type="range"
            min={1}
            max={3}
            step={0.05}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            aria-label="Zoom foto"
            className="flex-1 accent-[#F97316] cursor-pointer"
          />
          <ZoomIn className="w-4 h-4 text-text-secondary shrink-0" />
          <span className="font-mono text-xs font-bold text-[#0B1D39] dark:text-white w-11 text-right">
            {zoom.toFixed(1)}x
          </span>
        </div>

        <p className="text-[11px] text-text-secondary flex items-center gap-1.5">
          <Crop className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
          <span>Geser foto untuk mengatur posisi, lalu klik Terapkan &amp; Upload.</span>
        </p>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-text-secondary hover:text-[#0B1D39] dark:hover:text-white transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={processing || !previewUrl}
            onClick={() => void handleConfirm()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#ea580c] disabled:opacity-50 text-xs font-bold text-white shadow-sm transition-colors"
          >
            <Check className="w-4 h-4" />
            {processing ? 'Memproses...' : 'Terapkan & Upload'}
          </button>
        </div>
      </div>
    </Modal>
  );
}

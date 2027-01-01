import {ChangeEvent, DragEvent, useRef, useState} from 'react';
import {ImagePlus, RefreshCw, Trash2} from 'lucide-react';
import {PROFILE} from '../data/profile';

interface PortraitFrameProps {
  photoUrl: string | null;
  onPhotoChange?: (dataUrl: string | null) => void;
  editable?: boolean;
  variant?: 'hero' | 'badge';
  className?: string;
}

/**
 * Resizes an uploaded portrait cleanly on an offscreen canvas so it renders
 * crisply on retina screens while staying small enough for localStorage.
 */
function readAndOptimizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Não foi possível ler o arquivo.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Formato de imagem inválido.'));
      img.onload = () => {
        const maxDim = 960;
        let {width, height} = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.9));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function PortraitFrame({
  photoUrl,
  onPhotoChange,
  editable = false,
  variant = 'hero',
  className = '',
}: PortraitFrameProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFile = async (file?: File) => {
    if (!file || !onPhotoChange) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Selecione um arquivo de imagem (JPG, PNG ou WebP).');
      return;
    }
    setUploadError(null);
    setImageError(false);
    try {
      const optimized = await readAndOptimizeImage(file);
      onPhotoChange(optimized);
    } catch {
      setUploadError('Não foi possível carregar essa imagem.');
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    void handleFile(file);
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (!editable) return;
    const file = e.dataTransfer.files?.[0];
    void handleFile(file);
  };

  const hasValidPhoto = Boolean(photoUrl) && !imageError;
  const isBadge = variant === 'badge';

  return (
    <div
      className={`relative overflow-hidden select-none ${
        isBadge ? 'rounded-[22px]' : 'rounded-[26px]'
      } ${isDragging ? 'ring-2 ring-wine-soft' : ''} ${className}`}
      onDragOver={(e) => {
        if (!editable) return;
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      {hasValidPhoto ? (
        <>
          <img
            src={photoUrl!}
            alt={`Retrato de ${PROFILE.fullName}`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-[52%_18%] scale-[1.06]"
            draggable={false}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/18 via-transparent to-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/50"
          />
          {editable && (
            <div className="absolute right-3 bottom-3 left-3 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/88 px-3.5 py-2 text-xs font-medium text-ink shadow-sm backdrop-blur-md transition-colors hover:bg-white whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="Trocar foto"
              >
                <RefreshCw className="h-3.5 w-3.5 text-wine" strokeWidth={1.75} />
                <span>Trocar foto</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setImageError(false);
                  onPhotoChange?.(null);
                }}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/88 text-ink-muted shadow-sm backdrop-blur-md transition-colors hover:bg-white hover:text-wine shrink-0 cursor-pointer"
                aria-label="Remover foto"
                title="Remover foto"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#faf5f0] via-[#efe3de] to-[#e4cdd0] text-center">
          {/* Soft optical glass glow layers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-10 h-44 w-44 rounded-full bg-white/65 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-14 -left-10 h-48 w-48 rounded-full bg-wine/12 blur-3xl"
          />

          {/* Refined monogram crest preserving identity without inventing a fake face */}
          <div
            className={`relative flex flex-col items-center justify-center ${
              isBadge ? 'px-4 py-6' : 'px-8 py-10'
            }`}
          >
            <div
              className={`flex items-center justify-center rounded-full border border-white/85 bg-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_32px_-12px_rgba(72,19,37,0.18)] backdrop-blur-xl ${
                isBadge ? 'h-20 w-20' : 'h-28 w-28 sm:h-32 sm:w-32'
              }`}
            >
              <span
                className={`font-display font-semibold tracking-tight text-wine ${
                  isBadge ? 'text-3xl' : 'text-5xl sm:text-6xl'
                }`}
              >
                {PROFILE.initials}
              </span>
            </div>

            {!isBadge && (
              <div className="mt-6 max-w-[230px]">
                <p className="text-sm font-medium text-ink">Foto original</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  Adicione sua foto para exibi-la aqui e no crachá de entrada.
                </p>
                {editable && (
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="liquid-glass-pill-btn mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-white transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ImagePlus className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>Selecionar foto</span>
                  </button>
                )}
                {uploadError && (
                  <p className="mt-2.5 text-xs text-wine" role="alert">
                    {uploadError}
                  </p>
                )}
              </div>
            )}

            {isBadge && (
              <p className="mt-3 text-[11px] font-medium tracking-wide text-wine/75">
                {PROFILE.shortName}
              </p>
            )}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/65"
          />
        </div>
      )}

      {editable && (
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleInputChange}
          className="hidden"
          aria-label="Enviar foto original"
        />
      )}
    </div>
  );
}

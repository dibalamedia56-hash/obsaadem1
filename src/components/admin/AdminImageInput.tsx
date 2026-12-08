import { useRef, useState, ChangeEvent } from 'react';
import { Upload, Image as ImageIcon, Trash2, User } from 'lucide-react';
import { uploadImageAsset } from '../../lib/firebase';

const PERSONAL_PHOTO_URL = '/assets/aistudio/file_0000000020b081fd85fa60e8c524de28_32d1cf1e.png';

const STUDIO_PRESETS = [
  {
    label: 'Personal Photo',
    url: PERSONAL_PHOTO_URL,
  },
  {
    label: 'AI Workspace',
    url: '/src/assets/images/project_ai_workspace_1796737558901.jpg',
  },
  {
    label: 'Media Studio',
    url: '/src/assets/images/project_media_studio_1796737559065.jpg',
  },
  {
    label: 'Gold Monolith',
    url: '/src/assets/images/gallery_gold_monolith_1796737558978.jpg',
  },
  {
    label: 'Kinetic Brass',
    url: '/src/assets/images/gallery_kinetic_brass_1796737560471.jpg',
  },
  {
    label: 'Optics Macro',
    url: '/src/assets/images/gallery_optics_craft_1796737560615.jpg',
  },
];

interface AdminImageInputProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  folder: 'profile' | 'projects' | 'gallery';
}

export default function AdminImageInput({
  label,
  value,
  onChange,
  folder,
}: AdminImageInputProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [previewFailed, setPreviewFailed] = useState(false);

  const presets =
    folder === 'profile'
      ? STUDIO_PRESETS.filter((p) => p.url === PERSONAL_PHOTO_URL)
      : STUDIO_PRESETS.filter((p) => p.url !== PERSONAL_PHOTO_URL);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setUploading(true);
    try {
      const downloadUrl = await uploadImageAsset(file, folder);
      setPreviewFailed(false);
      onChange(downloadUrl);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Unable to upload image.'
      );
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const isProfile = folder === 'profile';

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-medium text-[#F4F1EA]">{label}</label>
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors cursor-pointer disabled:opacity-50"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
          </button>

          {isProfile && value.trim() && (
            <button
              type="button"
              onClick={() => {
                setPreviewFailed(false);
                setUploadError(null);
                onChange('');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-white/15 text-[#A39E93] hover:text-red-300 hover:border-red-400/40 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Remove Photo</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div
          className={`w-24 h-24 overflow-hidden bg-[#050505] flex items-center justify-center shrink-0 ${
            isProfile
              ? 'rounded-full border-2 border-[#D4AF37]/50 shadow-[0_10px_28px_-8px_rgba(212,175,55,0.28)]'
              : 'rounded-xl border border-white/12'
          }`}
        >
          {value.trim() && !previewFailed ? (
            <img
              src={value}
              alt="Selected preview"
              referrerPolicy="no-referrer"
              onError={() => setPreviewFailed(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : isProfile ? (
            <div className="flex flex-col items-center justify-center text-[#D4AF37]">
              <User className="w-6 h-6" />
              <span className="text-[10px] text-[#A39E93] mt-0.5">Placeholder</span>
            </div>
          ) : (
            <ImageIcon className="w-6 h-6 text-[#A39E93]" />
          )}
        </div>

        <div className="flex-1 w-full space-y-2.5">
          <input
            type="text"
            value={value}
            onChange={(e) => {
              setPreviewFailed(false);
              setUploadError(null);
              onChange(e.target.value);
            }}
            placeholder={
              isProfile
                ? 'Leave empty for clean placeholder, or enter https://... / /assets/aistudio/...'
                : 'https://... or /src/assets/images/...'
            }
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-xs sm:text-sm text-[#F4F1EA] placeholder:text-[#A39E93]/50 focus:outline-none focus:border-[#D4AF37]"
          />

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-[#A39E93] mr-1">
              {isProfile ? 'Default Photo:' : 'Studio Presets:'}
            </span>
            {presets.map((preset) => (
              <button
                key={preset.url}
                type="button"
                onClick={() => {
                  setPreviewFailed(false);
                  setUploadError(null);
                  onChange(preset.url);
                }}
                className={`px-2 py-1 text-[11px] rounded-md border transition-colors cursor-pointer ${
                  value === preset.url
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]'
                    : 'border-white/10 text-[#A39E93] hover:text-[#F4F1EA]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {uploadError && (
        <p className="text-xs text-amber-400" role="alert">
          {uploadError}
        </p>
      )}
    </div>
  );
}

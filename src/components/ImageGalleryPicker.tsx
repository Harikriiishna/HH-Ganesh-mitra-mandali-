import React, { useState, useRef } from 'react';
import {
  Image as ImageIcon,
  Camera,
  Video as VideoIcon,
  Trash2,
  Check,
  AlertCircle,
  Loader2,
  ChevronDown,
  ChevronUp,
  Link as LinkIcon,
  Sparkles,
  RotateCw,
  UploadCloud,
  Film,
} from 'lucide-react';
import {
  compressAndReadGalleryImage,
  validateImageFile,
  rotateDataUrlImage,
  extractVideoThumbnail,
} from '../utils/imageUtils.ts';
import { uploadFile, formatFileSize } from '../services/storageService.ts';

interface ImageGalleryPickerProps {
  value: string;
  onChange: (mediaUrl: string) => void;
  onMediaTypeChange?: (mediaType: 'image' | 'video') => void;
  allowVideo?: boolean;
  label?: string;
  helperText?: string;
  shape?: 'circle' | 'square' | 'banner';
  maxWidth?: number;
  maxHeight?: number;
  presets?: Array<{ label: string; url: string }>;
  placeholderIcon?: React.ReactNode;
  className?: string;
}

function isVideoSource(url: string, explicitType?: 'image' | 'video' | null): boolean {
  if (explicitType === 'video') return true;
  if (explicitType === 'image') return false;
  if (!url) return false;
  const lower = url.toLowerCase();
  return (
    lower.startsWith('data:video/') ||
    lower.includes('.mp4') ||
    lower.includes('.webm') ||
    lower.includes('.mov')
  );
}

export const ImageGalleryPicker: React.FC<ImageGalleryPickerProps> = ({
  value,
  onChange,
  onMediaTypeChange,
  allowVideo = false,
  label = 'Photo',
  helperText = 'Select directly from your gallery, drag & drop, or capture with camera',
  shape = 'circle',
  maxWidth = 1080,
  maxHeight = 1080,
  presets = [],
  placeholderIcon,
  className = '',
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [qualityMode, setQualityMode] = useState<'hd' | 'fast'>('hd');
  const [detectedType, setDetectedType] = useState<'image' | 'video' | null>(null);
  const [fileMetaInfo, setFileMetaInfo] = useState<string | null>(null);
  const [videoPoster, setVideoPoster] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showUrlOption, setShowUrlOption] = useState(false);
  const [customUrlInput, setCustomUrlInput] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraPhotoInputRef = useRef<HTMLInputElement | null>(null);
  const cameraVideoInputRef = useRef<HTMLInputElement | null>(null);

  const isVideo = isVideoSource(value, detectedType);

  const handleFileSelected = async (file: File | undefined | null) => {
    if (!file) return;

    setErrorMessage(null);
    const mime = (file.type || '').toLowerCase();
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    const isVidFile =
      mime.startsWith('video/') || ['mp4', 'webm', 'mov', '3gp', 'mkv', 'm4v'].includes(ext);

    if (isVidFile && !allowVideo) {
      setErrorMessage('Please select a photo (JPEG, PNG, WebP). Video is not enabled for this field.');
      return;
    }

    setIsProcessing(true);
    setProgress(15);

    try {
      if (isVidFile) {
        const meta = await extractVideoThumbnail(file);
        if (meta.thumbnailUrl) setVideoPoster(meta.thumbnailUrl);
        const uploaded = await uploadFile(file, 'mandali_media', (pct) => setProgress(pct));
        setDetectedType('video');
        if (onMediaTypeChange) onMediaTypeChange('video');
        setFileMetaInfo(
          `Video • ${formatFileSize(file.size)}${meta.duration ? ` • ${meta.duration}s` : ''}`
        );
        onChange(uploaded.downloadUrl);
      } else {
        const validation = validateImageFile(file);
        if (!validation.isValid) {
          setErrorMessage(validation.error || 'Please select a valid image file.');
          return;
        }
        setProgress(45);
        const targetDim = qualityMode === 'hd' ? Math.max(maxWidth, 1280) : 780;
        const targetQuality = qualityMode === 'hd' ? 0.84 : 0.68;
        const compressedDataUrl = await compressAndReadGalleryImage(file, {
          maxWidth: targetDim,
          maxHeight: targetDim,
          quality: targetQuality,
          maxSizeBytes: qualityMode === 'hd' ? 450 * 1024 : 220 * 1024,
        });
        setProgress(100);
        setDetectedType('image');
        if (onMediaTypeChange) onMediaTypeChange('image');
        const approxBytes = Math.round((compressedDataUrl.length * 3) / 4);
        setFileMetaInfo(
          `${qualityMode === 'hd' ? 'HD Photo' : 'Optimized Photo'} • ${formatFileSize(approxBytes)}`
        );
        onChange(compressedDataUrl);
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'Failed to process selected media from device.');
    } finally {
      setIsProcessing(false);
      setTimeout(() => setProgress(0), 600);
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (cameraPhotoInputRef.current) cameraPhotoInputRef.current.value = '';
      if (cameraVideoInputRef.current) cameraVideoInputRef.current.value = '';
    }
  };

  const handleRotateImage = async () => {
    if (!value || isVideo) return;
    setIsProcessing(true);
    try {
      const rotated = await rotateDataUrlImage(value);
      onChange(rotated);
    } catch {
      setErrorMessage('Could not rotate this image.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRemove = () => {
    onChange('');
    setDetectedType(null);
    setFileMetaInfo(null);
    setVideoPoster('');
    setErrorMessage(null);
  };

  const handleApplyUrl = () => {
    if (customUrlInput.trim()) {
      const url = customUrlInput.trim();
      const isVid = isVideoSource(url);
      setDetectedType(isVid ? 'video' : 'image');
      if (onMediaTypeChange) onMediaTypeChange(isVid ? 'video' : 'image');
      setFileMetaInfo(isVid ? 'External Video Link' : 'External Photo Link');
      onChange(url);
      setCustomUrlInput('');
      setShowUrlOption(false);
    }
  };

  return (
    <div className={`space-y-2.5 ${className}`}>
      {/* Label, Quality Toggle, and Status Badge */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <label className="block text-xs font-bold text-[var(--text-primary)]">
            {label}
          </label>
          {helperText && (
            <p className="text-[11px] text-[var(--text-muted)] leading-tight mt-0.5">
              {helperText}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {/* HD vs Data Saver Toggle */}
          <button
            type="button"
            onClick={() => setQualityMode(qualityMode === 'hd' ? 'fast' : 'hd')}
            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border transition cursor-pointer ${
              qualityMode === 'hd'
                ? 'bg-amber-100 text-amber-900 border-amber-300'
                : 'bg-slate-100 text-slate-700 border-slate-300'
            }`}
            title="Switch between High-Definition (1080p) and Fast Upload compression"
          >
            {qualityMode === 'hd' ? '✨ HD Quality' : '⚡ Fast Upload'}
          </button>

          {value && (
            <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
              <Check className="w-3 h-3" />
              <span>{isVideo ? 'Video Ready' : 'Photo Ready'}</span>
            </span>
          )}
        </div>
      </div>

      {/* Hidden File Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept={allowVideo ? 'image/*,video/mp4,video/webm,video/quicktime,video/*' : 'image/*'}
        className="hidden"
        onChange={(e) => handleFileSelected(e.target.files?.[0])}
      />
      <input
        ref={cameraPhotoInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => handleFileSelected(e.target.files?.[0])}
      />
      {allowVideo && (
        <input
          ref={cameraVideoInputRef}
          type="file"
          accept="video/*"
          capture="environment"
          className="hidden"
          onChange={(e) => handleFileSelected(e.target.files?.[0])}
        />
      )}

      {/* Main Picker & Drag-and-Drop Card */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFileSelected(e.dataTransfer.files?.[0]);
        }}
        className={`p-3.5 rounded-2xl border transition-all ${
          isDragging
            ? 'bg-amber-50/90 border-2 border-dashed border-red-500 ring-2 ring-red-500/20'
            : 'bg-[var(--bg-surface-muted)] border-[var(--border-default)]'
        }`}
      >
        <div className="flex flex-col sm:flex-row items-center gap-4">
          
          {/* Thumbnail / Video Preview Box */}
          <div className="relative shrink-0 group">
            {shape === 'circle' && (
              <div className="w-20 h-20 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-800 border-2 border-amber-400 shadow-md flex items-center justify-center">
                {value ? (
                  isVideo ? (
                    <video
                      src={value}
                      poster={videoPoster || undefined}
                      className="w-full h-full object-cover"
                      muted
                      playsInline
                    />
                  ) : (
                    <img src={value} alt="Selected" className="w-full h-full object-cover" />
                  )
                ) : (
                  placeholderIcon || <ImageIcon className="w-8 h-8 text-slate-400" />
                )}
              </div>
            )}

            {shape === 'square' && (
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 border-2 border-amber-400 shadow-md flex items-center justify-center">
                {value ? (
                  isVideo ? (
                    <video
                      src={value}
                      poster={videoPoster || undefined}
                      controls
                      className="w-full h-full object-cover"
                      playsInline
                    />
                  ) : (
                    <img src={value} alt="Selected" className="w-full h-full object-cover" />
                  )
                ) : (
                  placeholderIcon || <ImageIcon className="w-8 h-8 text-slate-400" />
                )}
              </div>
            )}

            {shape === 'banner' && (
              <div className="w-full sm:w-44 h-24 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 shadow-xs flex items-center justify-center">
                {value ? (
                  isVideo ? (
                    <video
                      src={value}
                      poster={videoPoster || undefined}
                      controls
                      className="w-full h-full object-cover bg-black"
                      playsInline
                    />
                  ) : (
                    <img src={value} alt="Banner preview" className="w-full h-full object-cover" />
                  )
                ) : (
                  placeholderIcon || (
                    <div className="flex flex-col items-center text-slate-400">
                      <UploadCloud className="w-7 h-7" />
                      <span className="text-[9px] font-bold mt-0.5">
                        {allowVideo ? 'Photo / Video' : 'Photo'}
                      </span>
                    </div>
                  )
                )}
              </div>
            )}

            {/* Spinner Overlay while processing */}
            {isProcessing && (
              <div className="absolute inset-0 bg-black/65 backdrop-blur-2xs rounded-xl flex flex-col items-center justify-center text-white text-[10px] font-bold p-1">
                <Loader2 className="w-5 h-5 animate-spin text-amber-400 mb-1" />
                <span>{progress > 0 ? `${progress}%` : 'Processing...'}</span>
              </div>
            )}
          </div>

          {/* Action Buttons: Gallery, Camera Photo, Camera Video, Rotate, Remove */}
          <div className="flex-1 w-full space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              
              {/* Button 1: Direct Gallery Selection */}
              <button
                type="button"
                disabled={isProcessing}
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 min-w-[140px] px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-bold text-xs shadow-xs transition active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {allowVideo ? (
                  <Film className="w-4 h-4 text-amber-200 shrink-0" />
                ) : (
                  <ImageIcon className="w-4 h-4 text-amber-200 shrink-0" />
                )}
                <span>
                  {value
                    ? allowVideo
                      ? 'Change Photo / Video'
                      : 'Change Photo'
                    : allowVideo
                    ? 'Upload Photo or Video'
                    : 'Choose from Gallery'}
                </span>
              </button>

              {/* Button 2: Camera Photo Capture */}
              <button
                type="button"
                disabled={isProcessing}
                onClick={() => cameraPhotoInputRef.current?.click()}
                className="px-3 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 font-bold text-xs transition active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                title="Take photo using camera"
              >
                <Camera className="w-4 h-4 text-red-600 shrink-0" />
                <span>Camera</span>
              </button>

              {/* Button 3: Camera Video Capture (when allowVideo is true) */}
              {allowVideo && (
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => cameraVideoInputRef.current?.click()}
                  className="px-3 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 font-bold text-xs transition active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                  title="Record video using camera"
                >
                  <VideoIcon className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Video</span>
                </button>
              )}

              {/* Button 4: Rotate 90° for images */}
              {value && !isVideo && (
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={handleRotateImage}
                  className="p-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-medium text-xs transition cursor-pointer"
                  title="Rotate photo 90°"
                >
                  <RotateCw className="w-4 h-4" />
                </button>
              )}

              {/* Button 5: Clear / Remove */}
              {value && (
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={handleRemove}
                  className="p-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900 font-medium text-xs transition cursor-pointer"
                  title="Remove selected media"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Live Progress Bar */}
            {isProcessing && progress > 0 && (
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-600 to-amber-500 transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}

            <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
              <span>
                {fileMetaInfo ||
                  (allowVideo
                    ? 'Supports HD Photos (JPEG, PNG, HEIC) & Videos (MP4, MOV, WebM) or Drag & Drop.'
                    : 'Supports HD Photos (JPEG, PNG, WebP, HEIC) or Drag & Drop.')}
              </span>
            </div>
          </div>
        </div>

        {/* Error Notification */}
        {errorMessage && (
          <div className="mt-2.5 p-2 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Quick Devotional Presets (if provided) */}
        {presets && presets.length > 0 && (
          <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] space-y-1.5">
            <span className="text-[10px] font-bold text-[var(--text-muted)] flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>Or choose a traditional devotional avatar:</span>
            </span>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {presets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setDetectedType('image');
                    onChange(preset.url);
                  }}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-medium transition shrink-0 cursor-pointer ${
                    value === preset.url
                      ? 'bg-amber-100 dark:bg-amber-950/70 border-amber-500 text-amber-900 dark:text-amber-200 font-bold ring-1 ring-amber-400'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  <img
                    src={preset.url}
                    alt={preset.label}
                    className="w-4 h-4 rounded-full object-cover"
                  />
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Secondary Collapsible: Use link only if user specifically wants to paste a URL */}
        <div className="mt-2 pt-2 border-t border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => setShowUrlOption(!showUrlOption)}
            className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer"
          >
            <LinkIcon className="w-3 h-3" />
            <span>Advanced: paste custom web photo/video link instead</span>
            {showUrlOption ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          {showUrlOption && (
            <div className="mt-2 flex gap-2 animate-in fade-in">
              <input
                type="url"
                value={customUrlInput}
                onChange={(e) => setCustomUrlInput(e.target.value)}
                placeholder={allowVideo ? 'https://example.com/media.mp4 or .jpg' : 'https://example.com/photo.jpg'}
                className="flex-1 text-xs p-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={handleApplyUrl}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold transition"
              >
                Apply URL
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

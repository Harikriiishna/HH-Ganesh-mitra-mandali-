/**
 * Image & Video Utilities for direct gallery selection, camera capture, compression,
 * client-side rotation, and video frame thumbnail extraction.
 */

export interface CompressOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  maxSizeBytes?: number; // Target max size (default: 350KB)
}

/**
 * Validates whether a file is an acceptable image
 */
export function validateImageFile(file: File): { isValid: boolean; error?: string } {
  if (!file) {
    return { isValid: false, error: 'No file selected.' };
  }

  const isImageMime = file.type.startsWith('image/');
  const extension = file.name.split('.').pop()?.toLowerCase() || '';
  const allowedExtensions = ['jpg', 'jpeg', 'png', 'webp', 'heic', 'heif', 'gif', 'bmp'];

  if (!isImageMime && !allowedExtensions.includes(extension)) {
    return {
      isValid: false,
      error: 'Please select a valid image file (JPEG, PNG, WebP, or HEIC).',
    };
  }

  if (file.size > 35 * 1024 * 1024) {
    return {
      isValid: false,
      error: 'Selected image is too large (>35MB). Please choose a smaller photo.',
    };
  }

  return { isValid: true };
}

/**
 * Reads a File from gallery/camera and compresses it into an optimized JPEG Data URL.
 * Automatically performs adaptive downscaling so photos look crisp while staying within Firestore limits.
 */
export async function compressAndReadGalleryImage(
  file: File,
  options: CompressOptions = {}
): Promise<string> {
  const validation = validateImageFile(file);
  if (!validation.isValid) {
    throw new Error(validation.error || 'Invalid image file.');
  }

  const maxWidth = options.maxWidth || 1080;
  const maxHeight = options.maxHeight || 1080;
  const initialQuality = options.quality || 0.82;
  const maxSizeBytes = options.maxSizeBytes || 380 * 1024; // 380 KB target

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => {
      reject(new Error('Failed to read image from device storage. Please try again.'));
    };

    reader.onload = (readerEvent) => {
      const dataUrl = readerEvent.target?.result as string;
      if (!dataUrl) {
        reject(new Error('Image reader returned empty data.'));
        return;
      }

      const img = new Image();
      img.onerror = () => {
        reject(new Error('Could not decode the selected image file.'));
      };

      img.onload = () => {
        try {
          let { width, height } = img;

          if (width > maxWidth || height > maxHeight) {
            if (width / maxWidth > height / maxHeight) {
              height = Math.round((height * maxWidth) / width);
              width = maxWidth;
            } else {
              width = Math.round((width * maxHeight) / height);
              height = maxHeight;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = Math.max(width, 1);
          canvas.height = Math.max(height, 1);

          const ctx = canvas.getContext('2d', { alpha: false });
          if (!ctx) {
            resolve(dataUrl);
            return;
          }

          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          const outputFormat = 'image/jpeg';
          let outputQuality = initialQuality;
          let compressedDataUrl = canvas.toDataURL(outputFormat, outputQuality);

          const estimatedSize = Math.round((compressedDataUrl.length * 3) / 4);
          if (estimatedSize > maxSizeBytes && outputQuality > 0.45) {
            outputQuality = 0.62;
            if (canvas.width > 720) {
              const secondCanvas = document.createElement('canvas');
              secondCanvas.width = Math.round(canvas.width * 0.78);
              secondCanvas.height = Math.round(canvas.height * 0.78);
              const sCtx = secondCanvas.getContext('2d', { alpha: false });
              if (sCtx) {
                sCtx.fillStyle = '#FFFFFF';
                sCtx.fillRect(0, 0, secondCanvas.width, secondCanvas.height);
                sCtx.drawImage(canvas, 0, 0, secondCanvas.width, secondCanvas.height);
                compressedDataUrl = secondCanvas.toDataURL(outputFormat, outputQuality);
              } else {
                compressedDataUrl = canvas.toDataURL(outputFormat, outputQuality);
              }
            } else {
              compressedDataUrl = canvas.toDataURL(outputFormat, outputQuality);
            }
          }

          resolve(compressedDataUrl);
        } catch {
          resolve(dataUrl);
        }
      };

      img.src = dataUrl;
    };

    reader.readAsDataURL(file);
  });
}

/**
 * Rotates a Data URL or image URL by 90 degrees clockwise using an offscreen canvas.
 */
export async function rotateDataUrlImage(imageSrc: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onerror = () => reject(new Error('Could not rotate image.'));
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.height;
        canvas.height = img.width;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(imageSrc);
          return;
        }
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((90 * Math.PI) / 180);
        ctx.drawImage(img, -img.width / 2, -img.height / 2);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      } catch {
        resolve(imageSrc);
      }
    };
    img.src = imageSrc;
  });
}

/**
 * Extracts a poster frame thumbnail and duration from a selected Video file
 */
export async function extractVideoThumbnail(
  file: File
): Promise<{ thumbnailUrl: string; duration: number; width: number; height: number }> {
  return new Promise((resolve) => {
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.muted = true;
    video.playsInline = true;
    const objectUrl = URL.createObjectURL(file);

    const cleanup = () => {
      URL.revokeObjectURL(objectUrl);
    };

    const timeoutId = setTimeout(() => {
      cleanup();
      resolve({ thumbnailUrl: '', duration: 0, width: 640, height: 360 });
    }, 3500);

    video.onloadedmetadata = () => {
      video.currentTime = Math.min(0.5, (video.duration || 1) * 0.1);
    };

    video.onseeked = () => {
      clearTimeout(timeoutId);
      try {
        const maxDim = 480;
        let w = video.videoWidth || 640;
        let h = video.videoHeight || 360;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(w, 1);
        canvas.height = Math.max(h, 1);
        const ctx = canvas.getContext('2d');
        const thumbnailUrl = ctx
          ? (ctx.drawImage(video, 0, 0, canvas.width, canvas.height), canvas.toDataURL('image/jpeg', 0.72))
          : '';
        const duration = Number.isFinite(video.duration) ? Math.round(video.duration) : 0;
        cleanup();
        resolve({
          thumbnailUrl,
          duration,
          width: video.videoWidth || w,
          height: video.videoHeight || h,
        });
      } catch {
        cleanup();
        resolve({ thumbnailUrl: '', duration: 0, width: 640, height: 360 });
      }
    };

    video.onerror = () => {
      clearTimeout(timeoutId);
      cleanup();
      resolve({ thumbnailUrl: '', duration: 0, width: 640, height: 360 });
    };

    video.src = objectUrl;
  });
}

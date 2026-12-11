import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ClipboardPaste,
  Eye,
  Image as ImageIcon,
  Link2,
  RefreshCw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { AlertBanner } from '../../components/ui/AlertBanner';
import { Badge } from '../../components/ui/Badge';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { EmptyState } from '../../components/ui/EmptyState';
import { LoadingState } from '../../components/ui/LoadingState';
import { Modal } from '../../components/ui/Modal';
import { Pagination } from '../../components/ui/Pagination';
import { galleryService, getOptimizedCloudinaryUrl } from '../../services/gallery.service';
import { extractApiError, formatDate } from '../../utils/formatters';

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
]);

function formatFileSize(bytes = 0) {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function isValidHttpUrl(rawValue) {
  try {
    const parsed = new URL(String(rawValue || '').trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function createLocalId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function GalleryManagementPage() {
  // Existing gallery state
  const [images, setImages] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  // Upload queue state
  const [pendingItems, setPendingItems] = useState([]);
  const [urlInput, setUrlInput] = useState('');
  const [validationError, setValidationError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Preview & Delete modals
  const [previewImage, setPreviewImage] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fileInputRef = useRef(null);
  const pendingItemsRef = useRef(pendingItems);

  useEffect(() => {
    pendingItemsRef.current = pendingItems;
  }, [pendingItems]);

  // Clean up object URLs on unmount
  useEffect(() => {
    return () => {
      pendingItemsRef.current.forEach((item) => {
        if (item.objectUrl) {
          URL.revokeObjectURL(item.objectUrl);
        }
      });
    };
  }, []);

  const fetchGallery = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await galleryService.getAdminGallery({ page, limit: 12 });
      setImages(res.images);
      setPagination(res.pagination);
    } catch (err) {
      setError(extractApiError(err, 'Failed to load gallery images.'));
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchGallery();
  }, [fetchGallery]);

  const queueFiles = useCallback((fileList, sourceType = 'FILE') => {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;

    const errors = [];
    const accepted = [];

    files.forEach((file) => {
      const mime = String(file.type || '').toLowerCase();
      if (!ALLOWED_MIME_TYPES.has(mime)) {
        errors.push(
          `"${file.name || 'Image'}" has an unsupported format (${mime || 'unknown'}). Use JPG, PNG, WEBP, GIF, or AVIF.`
        );
        return;
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        errors.push(`"${file.name || 'Image'}" exceeds the 10 MB size limit.`);
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      accepted.push({
        id: createLocalId(),
        sourceType,
        file,
        name: file.name || (sourceType === 'PASTE' ? 'pasted-image.png' : 'image'),
        sizeBytes: file.size,
        previewUrl: objectUrl,
        objectUrl,
      });
    });

    if (errors.length > 0) {
      setValidationError(errors[0]);
    } else {
      setValidationError('');
    }

    if (accepted.length > 0) {
      setPendingItems((prev) => [...prev, ...accepted]);
    }
  }, []);

  // Global Ctrl+V paste support when not focused on text input
  useEffect(() => {
    const handlePaste = (event) => {
      if (uploading) return;
      const items = event.clipboardData?.items;
      if (!items || items.length === 0) return;

      const imageFiles = [];
      for (const item of items) {
        if (item.kind === 'file' && item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            const ext = file.type.split('/')[1] || 'png';
            const namedFile =
              file.name && file.name !== 'image.png'
                ? file
                : new File([file], `pasted-${Date.now()}.${ext}`, { type: file.type });
            imageFiles.push(namedFile);
          }
        }
      }

      if (imageFiles.length > 0) {
        event.preventDefault();
        queueFiles(imageFiles, 'PASTE');
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [queueFiles, uploading]);

  function handleFileInputChange(event) {
    queueFiles(event.target.files, 'FILE');
    event.target.value = '';
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    if (uploading) return;
    queueFiles(event.dataTransfer?.files, 'FILE');
  }

  function handleAddUrl(event) {
    event.preventDefault();
    if (uploading) return;

    const trimmed = urlInput.trim();
    if (!trimmed) {
      setValidationError('Please enter an image URL.');
      return;
    }

    if (!isValidHttpUrl(trimmed)) {
      setValidationError('Please enter a valid HTTP or HTTPS image URL.');
      return;
    }

    const alreadyQueued = pendingItems.some(
      (item) => item.sourceType === 'URL' && item.url === trimmed
    );
    if (alreadyQueued) {
      setValidationError('This image URL is already in your pending upload list.');
      return;
    }

    setValidationError('');
    let displayName = 'Image from URL';
    try {
      const urlPath = new URL(trimmed).pathname;
      const lastSeg = urlPath.split('/').filter(Boolean).pop();
      if (lastSeg) displayName = lastSeg;
    } catch {
      // keep default
    }

    setPendingItems((prev) => [
      ...prev,
      {
        id: createLocalId(),
        sourceType: 'URL',
        url: trimmed,
        name: displayName,
        previewUrl: trimmed,
      },
    ]);
    setUrlInput('');
  }

  function handleRemovePending(id) {
    if (uploading) return;
    setPendingItems((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.objectUrl) {
        URL.revokeObjectURL(target.objectUrl);
      }
      return prev.filter((item) => item.id !== id);
    });
  }

  async function handleUploadAll() {
    if (uploading || pendingItems.length === 0) return;

    setUploading(true);
    setUploadProgress(0);
    setError('');
    setFeedback('');
    setValidationError('');

    const fileItems = pendingItems.filter(
      (item) => item.sourceType === 'FILE' || item.sourceType === 'PASTE'
    );
    const urlItems = pendingItems.filter((item) => item.sourceType === 'URL');

    let uploadedCount = 0;

    try {
      if (fileItems.length > 0) {
        const uploadedFiles = await galleryService.uploadFiles(fileItems, (progressEvent) => {
          if (progressEvent.total) {
            const pct = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setUploadProgress(urlItems.length > 0 ? Math.min(pct, 80) : pct);
          }
        });
        uploadedCount += uploadedFiles.length;
      }

      if (urlItems.length > 0) {
        setUploadProgress(fileItems.length > 0 ? 85 : 50);
        const uploadedUrls = await galleryService.uploadUrls(urlItems.map((i) => i.url));
        uploadedCount += uploadedUrls.length;
        setUploadProgress(100);
      }

      // Clean up object URLs and clear pending list
      pendingItems.forEach((item) => {
        if (item.objectUrl) {
          URL.revokeObjectURL(item.objectUrl);
        }
      });
      setPendingItems([]);
      setFeedback(
        `Successfully uploaded ${uploadedCount} image${uploadedCount === 1 ? '' : 's'} to the gallery.`
      );
      setPage(1);
      await fetchGallery();
    } catch (err) {
      setError(extractApiError(err, 'Failed to upload gallery images. Please try again.'));
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    setError('');
    setFeedback('');

    try {
      await galleryService.deleteImage(deleteTarget._id);
      setFeedback(
        `Deleted "${deleteTarget.originalName || 'gallery image'}" from gallery and Cloudinary.`
      );
      if (previewImage?._id === deleteTarget._id) {
        setPreviewImage(null);
      }
      setDeleteTarget(null);
      await fetchGallery();
    } catch (err) {
      setError(extractApiError(err, 'Failed to delete gallery image.'));
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-brand-black">
            Gallery Management
          </h1>
          <p className="mt-1 text-sm text-brand-charcoal">
            Upload, preview, and manage fellowship photographs stored in Cloudinary.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchGallery}
          disabled={loading}
          className="inline-flex min-h-[40px] items-center justify-center gap-2 self-start rounded-lg border border-brand-border bg-brand-white px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-brand-black transition-colors hover:border-brand-black hover:bg-brand-light disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      <AlertBanner variant="success" message={feedback} onDismiss={() => setFeedback('')} />
      <AlertBanner variant="error" message={error} onDismiss={() => setError('')} />
      <AlertBanner
        variant="error"
        message={validationError}
        onDismiss={() => setValidationError('')}
      />

      {/* Upload Section */}
      <section className="rounded-2xl border border-brand-border bg-brand-white p-4 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-brand-black">Upload Images</h2>
            <p className="text-xs text-brand-charcoal">
              Supports JPG, JPEG, PNG, WEBP, GIF, and AVIF up to 10 MB per image.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-charcoal">
            <ClipboardPaste className="h-3.5 w-3.5" />
            Tip: Press <kbd className="rounded border border-brand-border bg-brand-light px-1.5 py-0.5 text-[11px] font-semibold">Ctrl+V</kbd> anywhere to paste an image
          </span>
        </div>

        {/* Drag & Drop + File Selection + Paste Area */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!uploading) setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`mt-4 flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-8 text-center transition-colors ${
            isDragging
              ? 'border-brand-black bg-brand-light'
              : 'border-brand-border bg-brand-light/40 hover:border-brand-charcoal'
          }`}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-border bg-brand-white text-brand-black">
            <Upload className="h-5 w-5" />
          </div>
          <p className="mt-3 text-sm font-semibold text-brand-black">
            Drag and drop images here, or paste from clipboard
          </p>
          <p className="mt-1 text-xs text-brand-charcoal">
            Select multiple files from your computer or paste directly with Ctrl+V
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp,image/gif,image/avif"
              multiple
              onChange={handleFileInputChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-brand-black bg-brand-black px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-white transition-colors hover:bg-brand-charcoal disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" />
              Select Files
            </button>
          </div>
        </div>

        {/* Image URL Input */}
        <form onSubmit={handleAddUrl} className="mt-4 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-charcoal" />
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              disabled={uploading}
              placeholder="Paste an image URL (https://example.com/photo.jpg)"
              aria-label="Image URL"
              className="h-10 w-full rounded-lg border border-brand-border bg-brand-white pl-9 pr-3 text-sm text-brand-black placeholder:text-brand-charcoal/60 focus:border-brand-black focus:outline-none disabled:opacity-50"
            />
          </div>
          <button
            type="submit"
            disabled={uploading}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-brand-black bg-brand-white px-4 text-xs font-semibold uppercase tracking-wider text-brand-black transition-colors hover:bg-brand-black hover:text-brand-white disabled:opacity-50"
          >
            Add URL
          </button>
        </form>

        {/* Pending Uploads Preview Grid */}
        {pendingItems.length > 0 && (
          <div className="mt-6 border-t border-brand-border pt-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-semibold text-brand-black">
                Pending Uploads ({pendingItems.length})
              </p>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => {
                    pendingItems.forEach((item) => {
                      if (item.objectUrl) URL.revokeObjectURL(item.objectUrl);
                    });
                    setPendingItems([]);
                  }}
                  className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-brand-border bg-brand-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-charcoal hover:border-brand-black hover:text-brand-black disabled:opacity-50"
                >
                  Clear All
                </button>
                <button
                  type="button"
                  disabled={uploading}
                  onClick={handleUploadAll}
                  className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-lg border border-brand-black bg-brand-black px-5 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-white transition-colors hover:bg-brand-charcoal disabled:opacity-50"
                >
                  <Upload className="h-3.5 w-3.5" />
                  {uploading
                    ? `Uploading${uploadProgress > 0 ? ` (${uploadProgress}%)` : '...'}`
                    : `Upload ${pendingItems.length} Image${pendingItems.length === 1 ? '' : 's'}`}
                </button>
              </div>
            </div>

            {uploading && (
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-brand-light">
                <div
                  className="h-full bg-brand-black transition-all duration-300"
                  style={{ width: `${Math.max(uploadProgress, 10)}%` }}
                />
              </div>
            )}

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {pendingItems.map((item) => (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-xl border border-brand-border bg-brand-light"
                >
                  <button
                    type="button"
                    disabled={uploading}
                    onClick={() => handleRemovePending(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="absolute right-1.5 top-1.5 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-brand-border bg-brand-white/95 text-brand-black shadow-sm transition-colors hover:border-brand-black hover:bg-brand-black hover:text-brand-white disabled:opacity-50"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>

                  <div className="aspect-square w-full overflow-hidden bg-brand-light">
                    <img
                      src={item.previewUrl}
                      alt={item.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="border-t border-brand-border bg-brand-white px-2.5 py-2">
                    <p className="truncate text-xs font-medium text-brand-black" title={item.name}>
                      {item.name}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-1 text-[11px] text-brand-charcoal">
                      <span className="uppercase tracking-wider">{item.sourceType}</span>
                      {item.sizeBytes ? <span>{formatFileSize(item.sizeBytes)}</span> : null}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Existing Gallery Section */}
      <section className="rounded-2xl border border-brand-border bg-brand-white p-4 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-brand-black">Existing Gallery</h2>
            <p className="text-xs text-brand-charcoal">
              {pagination ? `${pagination.total} total image${pagination.total === 1 ? '' : 's'}` : 'Uploaded gallery images'}
            </p>
          </div>
        </div>

        {loading ? (
          <LoadingState label="Loading gallery images..." />
        ) : images.length === 0 ? (
          <EmptyState
            icon={ImageIcon}
            title="No gallery images yet"
            description="Upload photographs above using file selection, clipboard paste (Ctrl+V), or an image URL."
          />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {images.map((image) => (
                <div
                  key={image._id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-brand-border bg-brand-white transition-colors hover:border-brand-black"
                >
                  <button
                    type="button"
                    onClick={() => setPreviewImage(image)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-brand-light text-left focus:outline-none"
                    aria-label={`Preview ${image.originalName || 'gallery image'}`}
                  >
                    <img
                      src={getOptimizedCloudinaryUrl(image.imageUrl, { width: 600 })}
                      alt={image.altText || image.originalName || 'Gallery image'}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between gap-2.5 p-3">
                    <div className="min-w-0">
                      <p
                        className="truncate text-xs font-semibold text-brand-black"
                        title={image.originalName || image.publicId}
                      >
                        {image.originalName || 'Fellowship Photograph'}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center justify-between gap-1 text-[11px] text-brand-charcoal">
                        <span>{formatDate(image.uploadedAt)}</span>
                        {image.sizeBytes ? <span>{formatFileSize(image.sizeBytes)}</span> : null}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-brand-border pt-2.5">
                      <Badge value={image.sourceType || 'FILE'} />
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setPreviewImage(image)}
                          aria-label="Full-size preview"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-brand-border bg-brand-white text-brand-charcoal transition-colors hover:border-brand-black hover:text-brand-black"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(image)}
                          aria-label={`Delete ${image.originalName || 'image'}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-brand-border bg-brand-white text-brand-charcoal transition-colors hover:border-brand-black hover:bg-brand-black hover:text-brand-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {pagination && (
              <div className="mt-6">
                <Pagination pagination={pagination} onPageChange={setPage} />
              </div>
            )}
          </>
        )}
      </section>

      {/* Full-size Preview Modal */}
      <Modal
        isOpen={Boolean(previewImage)}
        title={previewImage?.originalName || 'Gallery Image Preview'}
        subtitle={
          previewImage?.uploadedAt ? `Uploaded ${formatDate(previewImage.uploadedAt)}` : undefined
        }
        onClose={() => setPreviewImage(null)}
        maxWidth="max-w-4xl"
      >
        {previewImage && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-xl border border-brand-border bg-brand-light">
              <img
                src={getOptimizedCloudinaryUrl(previewImage.imageUrl, { width: 1600 })}
                alt={previewImage.altText || previewImage.originalName || 'Gallery preview'}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-brand-charcoal">
              <span>
                {previewImage.width && previewImage.height
                  ? `${previewImage.width} × ${previewImage.height} px`
                  : 'Cloudinary Hosted'}
                {previewImage.sizeBytes ? ` • ${formatFileSize(previewImage.sizeBytes)}` : ''}
              </span>
              <button
                type="button"
                onClick={() => {
                  const target = previewImage;
                  setPreviewImage(null);
                  setDeleteTarget(target);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-brand-black bg-brand-white px-3 py-1.5 text-xs font-semibold text-brand-black hover:bg-brand-black hover:text-brand-white transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete Image
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Gallery Image"
        message={`Are you sure you want to permanently delete "${
          deleteTarget?.originalName || 'this image'
        }"? This will remove it from both the database and Cloudinary storage.`}
        confirmLabel="Delete Permanently"
        isProcessing={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => !deleting && setDeleteTarget(null)}
      />
    </div>
  );
}

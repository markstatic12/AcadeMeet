import { useRef, useState } from 'react';
import { FileIcon, UploadIcon } from '../../icons';
import { cn } from '../../lib/cn';
import { getErrorMessage } from '../../lib/errors';
import { notify } from '../../lib/feedback';
import { noteService } from '../../services/noteService';
import logger from '../../utils/logger';
import { Button } from '../ui/Button';
import { Dialog } from '../ui/Dialog';
import { Notice } from '../ui/Notice';

const formatSize = (bytes) => (bytes < 1048576 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1048576).toFixed(1)} MB`);

/** Uploads one file and passes its path to `onUploaded`. The session form links it on save. */
export const UploadNoteDialog = ({ open, onClose, onUploaded }) => {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const close = () => {
    setFile(null);
    setError(null);
    setDragging(false);
    onClose();
  };

  const pick = (files) => {
    if (!files?.length) return;
    setFile(files[0]);
    setError(null);
  };

  const handleUpload = async () => {
    setUploading(true);
    setError(null);
    try {
      const note = await noteService.uploadFileNote(file, { title: file.name });
      if (note.filepath) onUploaded(note.filepath);
      notify.success(`${file.name} was added.`);
      close();
    } catch (err) {
      logger.error('Upload failed:', err);
      setError(getErrorMessage(err, "Your file wasn't uploaded. Please try again."));
    } finally {
      setUploading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={close}
      title="Add a file"
      description="PDFs, images and documents work best. Everyone who can open the session can download it."
      footer={
        <>
          <Button variant="secondary" onClick={close} disabled={uploading}>
            Cancel
          </Button>
          <Button onClick={handleUpload} loading={uploading} disabled={!file}>
            {uploading ? 'Uploading' : 'Upload file'}
          </Button>
        </>
      }
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        aria-label="File to upload"
        onChange={(event) => {
          pick(event.target.files);
          event.target.value = '';
        }}
      />
      <button
        type="button"
        data-autofocus
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          pick(event.dataTransfer?.files);
        }}
        className={cn(
          'flex w-full flex-col items-center gap-1 rounded-xl border border-dashed px-4 py-10 text-center transition-colors',
          dragging ? 'border-brand-600 bg-brand-50' : 'border-control hover:border-brand-600 hover:bg-canvas',
        )}
      >
        {file ? (
          <>
            <FileIcon className="mb-1 h-6 w-6 text-brand-600" aria-hidden />
            <span className="max-w-full break-all font-semibold">{file.name}</span>
            <span className="text-sm text-ink-soft">{formatSize(file.size)}. Select to choose a different file.</span>
          </>
        ) : (
          <>
            <UploadIcon className="mb-1 h-6 w-6 text-brand-600" aria-hidden />
            <span className="font-semibold">Choose a file</span>
            <span className="text-sm text-ink-soft">or drop it here</span>
          </>
        )}
      </button>
      {error && (
        <Notice tone="error" className="mt-4">
          {error}
        </Notice>
      )}
    </Dialog>
  );
};

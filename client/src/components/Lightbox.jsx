import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Lightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div className="lightbox-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-bar">
          <span className="lightbox-caption">{image.caption || image.title}</span>
          <button
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label="Close image preview"
          >
            <X size={18} />
          </button>
        </div>
        <div className="lightbox-image-wrap">
          <img src={image.imageUrl || image.url} alt={image.caption || image.title} />
        </div>
      </div>
    </div>
  );
}


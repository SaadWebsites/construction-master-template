"use client";

import { useRef, useState } from "react";
import { Icon } from "./Icon";

const ACCEPTED_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const ACCEPTED_LABEL = "PDF, JPG, PNG, DOC, DOCX";
const MAX_SIZE = 10 * 1024 * 1024; // 10 MB

interface FileItem {
  file: File;
  error?: string;
}

export function FileUpload() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<FileItem[]>([]);

  function addFiles(files: FileList | null) {
    if (!files) return;
    const next: FileItem[] = [...items];
    Array.from(files).forEach((file) => {
      const validType = ACCEPTED_TYPES.includes(file.type);
      const validSize = file.size <= MAX_SIZE;
      next.push({
        file,
        error: !validType
          ? `Unsupported file type. ${ACCEPTED_LABEL} only.`
          : !validSize
            ? "File exceeds the 10 MB limit."
            : undefined,
      });
    });
    setItems(next);
    if (inputRef.current) inputRef.current.value = "";
  }

  function removeFile(index: number) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="group flex w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-line bg-smoke px-6 py-10 text-center transition-all duration-300 hover:border-accent hover:bg-white"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-coal transition-transform duration-300 group-hover:-translate-y-1">
          <Icon name="upload" size={24} />
        </span>
        <span className="font-display text-sm font-extrabold uppercase tracking-widest text-charcoal">
          Upload Plans, Drawings or Project Photos
        </span>
        <span className="text-xs uppercase tracking-widest text-muted">
          {ACCEPTED_LABEL} — up to 10 MB each
        </span>
      </button>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={ACCEPTED_TYPES.join(",")}
        className="sr-only"
        onChange={(e) => addFiles(e.target.files)}
      />

      {items.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {items.map((item, index) => (
            <li
              key={`${item.file.name}-${index}`}
              className="flex items-center gap-3 rounded-lg border border-line bg-white p-3 transition-colors hover:border-accent/50"
            >
              <Icon name="file" size={20} className="shrink-0 text-accent" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-charcoal">
                  {item.file.name}
                </p>
                <p className="text-xs text-muted">
                  {(item.file.size / 1024 / 1024).toFixed(2)} MB
                </p>
                {item.error ? (
                  <p className="text-xs font-semibold text-red-600">
                    {item.error}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => removeFile(index)}
                aria-label={`Remove ${item.file.name}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-muted transition-colors hover:border-red-600 hover:text-red-600"
              >
                <Icon name="close" size={18} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-3 text-xs text-muted">
        Files are reviewed on this device only — nothing is uploaded in this
        demo template.
      </p>
    </div>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import { upload } from "@vercel/blob/client";
import { listLibraryAction, type Library } from "./actions";
import { IconButton, SmallButton, inputCls } from "./ui";

const MAX_BYTES = 15 * 1024 * 1024;
const ACCEPT = "image/png,image/jpeg,image/webp,image/gif";

/** Boutons « Téléverser » + « Bibliothèque ». Appelle onPick pour chaque image choisie. */
export function ImageButtons(props: {
  onPick: (urls: string[]) => void;
  multiple?: boolean;
  label?: string;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setError("");
    setBusy(true);
    try {
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        if (!ACCEPT.split(",").includes(file.type)) {
          throw new Error(`« ${file.name} » : format non pris en charge (PNG, JPG, WebP ou GIF).`);
        }
        if (file.size > MAX_BYTES) {
          throw new Error(`« ${file.name} » dépasse 15 Mo.`);
        }
        const blob = await upload(file.name, file, {
          access: "public",
          handleUploadUrl: "/api/admin/upload",
        });
        urls.push(blob.url);
      }
      props.onPick(urls);
    } catch (e) {
      setError((e as Error).message || "Échec du téléversement.");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <SmallButton primary disabled={busy} onClick={() => fileRef.current?.click()}>
          {busy ? "Envoi…" : props.label ?? "Téléverser une image"}
        </SmallButton>
        <SmallButton onClick={() => setOpen(true)}>Bibliothèque</SmallButton>
        <input
          ref={fileRef}
          type="file"
          accept={ACCEPT}
          multiple={props.multiple}
          className="hidden"
          onChange={(e) => onFiles(e.target.files)}
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
      {open && (
        <LibraryModal
          multiple={props.multiple}
          onClose={() => setOpen(false)}
          onPick={(urls) => {
            props.onPick(urls);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}

function LibraryModal(props: {
  onClose: () => void;
  onPick: (urls: string[]) => void;
  multiple?: boolean;
}) {
  const [lib, setLib] = useState<Library | null>(null);
  const [tab, setTab] = useState<"uploads" | "site">("site");
  const [selected, setSelected] = useState<string[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    listLibraryAction()
      .then((l) => {
        setLib(l);
        if (l.uploads.length) setTab("uploads");
      })
      .catch(() => setError("Impossible de charger la bibliothèque."));
  }, []);

  const items =
    tab === "site"
      ? (lib?.site ?? []).map((u) => ({ url: u, name: u.slice(1) }))
      : lib?.uploads ?? [];

  const toggle = (url: string) => {
    if (!props.multiple) return props.onPick([url]);
    setSelected((s) => (s.includes(url) ? s.filter((x) => x !== url) : [...s, url]));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={props.onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="flex max-h-[85vh] w-full max-w-3xl flex-col rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b px-5 py-3">
          <h3 className="font-bree text-lg text-[#58937E]">Bibliothèque d&apos;images</h3>
          <IconButton label="Fermer" onClick={props.onClose}>
            ✕
          </IconButton>
        </div>
        <div className="flex gap-2 px-5 pt-3 text-sm">
          {(
            [
              ["uploads", `Téléversées (${lib?.uploads.length ?? 0})`],
              ["site", `Images du site (${lib?.site.length ?? 0})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`rounded-full px-3 py-1 ${
                tab === key ? "bg-[#58937E] text-white" : "bg-gray-100 text-gray-700"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {error && <p className="text-sm text-red-600">{error}</p>}
          {!lib && !error && <p className="text-sm text-gray-500">Chargement…</p>}
          {lib && tab === "uploads" && !lib.blobConfigured && (
            <p className="text-sm text-amber-700">
              Vercel Blob n&apos;est pas configuré : le téléversement est indisponible.
            </p>
          )}
          {lib && items.length === 0 && lib.blobConfigured && (
            <p className="text-sm text-gray-500">Aucune image ici pour l&apos;instant.</p>
          )}
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {items.map((it) => {
              const on = selected.includes(it.url);
              return (
                <button
                  key={it.url}
                  type="button"
                  onClick={() => toggle(it.url)}
                  className={`group relative aspect-square overflow-hidden rounded-xl border-2 bg-[repeating-conic-gradient(#f3f4f6_0%_25%,#fff_0%_50%)] [background-size:16px_16px] ${
                    on ? "border-[#58937E]" : "border-transparent hover:border-gray-300"
                  }`}
                  title={it.name}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.url} alt={it.name} loading="lazy" className="h-full w-full object-contain" />
                  {on && (
                    <span className="absolute right-1 top-1 rounded-full bg-[#58937E] px-1.5 text-xs text-white">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
        {props.multiple && (
          <div className="flex items-center justify-between border-t px-5 py-3">
            <span className="text-sm text-gray-500">{selected.length} sélectionnée(s)</span>
            <SmallButton primary disabled={!selected.length} onClick={() => props.onPick(selected)}>
              Ajouter
            </SmallButton>
          </div>
        )}
      </div>
    </div>
  );
}

/** Champ image : aperçu, chemin/URL, téléversement, bibliothèque. */
export function ImageField(props: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: React.ReactNode;
}) {
  return (
    <div>
      <span className="mb-1 block text-sm font-medium text-gray-700">
        {props.label}
      </span>
      <div className="flex items-start gap-3">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-[repeating-conic-gradient(#f3f4f6_0%_25%,#fff_0%_50%)] [background-size:16px_16px]">
          {props.value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={props.value} alt="" className="h-full w-full object-contain" />
          ) : (
            <span className="text-xs text-gray-400">Aucune</span>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input
            value={props.value}
            onChange={(e) => props.onChange(e.target.value)}
            placeholder="/image.png ou https://…"
            className={inputCls}
          />
          <div className="flex flex-wrap items-start gap-2">
            <ImageButtons onPick={(urls) => props.onChange(urls[0])} />
            {props.value && (
              <SmallButton onClick={() => props.onChange("")}>Retirer</SmallButton>
            )}
          </div>
        </div>
      </div>
      {props.hint && (
        <span className="mt-1 block text-xs text-gray-500">{props.hint}</span>
      )}
    </div>
  );
}

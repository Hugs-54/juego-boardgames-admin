"use client";

import React from "react";
import type { Block } from "@/lib/types";
import { toYoutubeEmbed } from "@/lib/utils";
import { ImageButtons, ImageField } from "./image-picker";
import {
  IconButton,
  ListEditor,
  RICH_HINT,
  TextArea,
  TextInput,
} from "./ui";

export function blockSummary(b: Block): string {
  switch (b.type) {
    case "info":
      return "Joueurs · durée · âge";
    case "bubbles":
      return b.main || "—";
    case "textImage":
      return b.title || b.text.slice(0, 50) || "—";
    case "video":
      return b.title || b.url || "—";
    case "reviews":
      return `${b.items.length} avis`;
    case "gallery":
      return `${b.images.length} image(s)`;
    case "stats":
      return `${b.items.length} statistique(s)`;
    case "timeline":
      return `${b.steps.length} étape(s)`;
    case "playtesters": {
      const n = b.names.split(/[\n,;]+/).filter((x) => x.trim()).length;
      return `${n} testeur(s)`;
    }
    case "contact":
      return b.title || "Nous contacter";
  }
}

export default function BlockEditor(props: {
  block: Block;
  onChange: (b: Block) => void;
}) {
  const { block } = props;
  const set = (patch: Record<string, unknown>) =>
    props.onChange({ ...block, ...patch } as Block);

  switch (block.type) {
    case "info":
      return (
        <p className="text-sm text-gray-600">
          Affiche le nombre de joueurs, la durée et l&apos;âge. Ces valeurs se
          modifient dans « En-tête de la page ». Ce bloc n&apos;a pas de couleur
          propre.
        </p>
      );

    case "contact":
      return (
        <div className="space-y-3">
          <TextInput
            label="Titre"
            value={block.title}
            onChange={(e) => set({ title: e.target.value })}
          />
          <p className="text-xs text-gray-500">
            Le formulaire de contact est toujours sur fond vert.
          </p>
        </div>
      );

    case "bubbles":
      return (
        <div className="space-y-3">
          <TextInput
            label="Mot principal (grande bulle)"
            value={block.main}
            maxLength={60}
            onChange={(e) => set({ main: e.target.value })}
          />
          <div className="grid gap-3 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <TextInput
                key={i}
                label={`Bulle ${i + 1}`}
                value={block.bubbles[i] ?? ""}
                maxLength={60}
                onChange={(e) => {
                  const b = [...block.bubbles];
                  while (b.length < 3) b.push("");
                  b[i] = e.target.value;
                  set({ bubbles: b });
                }}
              />
            ))}
          </div>
        </div>
      );

    case "textImage":
      return (
        <div className="space-y-3">
          <TextInput
            label="Titre (optionnel)"
            value={block.title}
            onChange={(e) => set({ title: e.target.value })}
          />
          <TextArea
            label="Texte"
            rows={7}
            value={block.text}
            onChange={(e) => set({ text: e.target.value })}
            hint={RICH_HINT}
          />
          <ImageField
            label="Image (optionnelle)"
            value={block.image}
            onChange={(v) => set({ image: v })}
          />
          {block.image && (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm font-medium text-gray-700">
                Position de l&apos;image
                <select
                  value={block.imageSide}
                  onChange={(e) => set({ imageSide: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="left">À gauche</option>
                  <option value="right">À droite</option>
                </select>
              </label>
              <TextInput
                label="Description de l'image (accessibilité)"
                value={block.imageAlt}
                onChange={(e) => set({ imageAlt: e.target.value })}
              />
            </div>
          )}
        </div>
      );

    case "video": {
      const embed = toYoutubeEmbed(block.url);
      return (
        <div className="space-y-3">
          <TextInput
            label="Titre (optionnel)"
            value={block.title}
            onChange={(e) => set({ title: e.target.value })}
          />
          <TextInput
            label="Lien YouTube"
            placeholder="https://www.youtube.com/watch?v=…"
            value={block.url}
            onChange={(e) => set({ url: e.target.value })}
            hint="Colle simplement le lien de la vidéo (watch, youtu.be ou embed)."
          />
          {block.url && !embed && (
            <p className="text-sm text-amber-700">
              Lien non reconnu : la vidéo ne sera pas affichée.
            </p>
          )}
          {embed && <p className="text-sm text-emerald-700">✓ Lien valide</p>}
        </div>
      );
    }

    case "reviews":
      return (
        <div className="space-y-3">
          <TextInput
            label="Titre du bloc"
            value={block.title}
            onChange={(e) => set({ title: e.target.value })}
          />
          <ListEditor
            items={block.items}
            onChange={(items) => set({ items })}
            newItem={() => ({ name: "", date: "", text: "" })}
            addLabel="Ajouter un avis"
            renderItem={(r, up) => (
              <div className="space-y-2">
                <div className="grid gap-2 sm:grid-cols-2">
                  <TextInput
                    label="Nom"
                    value={r.name}
                    onChange={(e) => up({ name: e.target.value })}
                  />
                  <TextInput
                    label="Date"
                    placeholder="Mai 2026"
                    value={r.date}
                    onChange={(e) => up({ date: e.target.value })}
                  />
                </div>
                <TextArea
                  label="Avis"
                  rows={4}
                  value={r.text}
                  onChange={(e) => up({ text: e.target.value })}
                />
              </div>
            )}
          />
        </div>
      );

    case "gallery": {
      const move = (i: number, d: number) => {
        const j = i + d;
        if (j < 0 || j >= block.images.length) return;
        const copy = [...block.images];
        [copy[i], copy[j]] = [copy[j], copy[i]];
        set({ images: copy });
      };
      return (
        <div className="space-y-3">
          <TextInput
            label="Titre du bloc"
            value={block.title}
            onChange={(e) => set({ title: e.target.value })}
          />
          <p className="text-xs text-gray-500">
            La première image est affichée en grand ; les 4 suivantes en
            vignettes, les autres dans le diaporama.
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {block.images.map((src, i) => (
              <div key={`${src}-${i}`} className="rounded-xl border border-gray-200 p-2">
                <div className="flex aspect-video items-center justify-center overflow-hidden rounded-lg bg-gray-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-full w-full object-contain" />
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-xs text-gray-500">#{i + 1}</span>
                  <div className="flex">
                    <IconButton label="Monter" onClick={() => move(i, -1)} disabled={i === 0}>
                      ←
                    </IconButton>
                    <IconButton
                      label="Descendre"
                      onClick={() => move(i, 1)}
                      disabled={i === block.images.length - 1}
                    >
                      →
                    </IconButton>
                    <IconButton
                      label="Supprimer"
                      danger
                      onClick={() => set({ images: block.images.filter((_, k) => k !== i) })}
                    >
                      ✕
                    </IconButton>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <ImageButtons
            multiple
            label="Ajouter des images"
            onPick={(urls) => set({ images: [...block.images, ...urls] })}
          />
        </div>
      );
    }

    case "stats":
      return (
        <div className="space-y-3">
          <TextInput
            label="Titre du bloc"
            value={block.title}
            onChange={(e) => set({ title: e.target.value })}
          />
          <ListEditor
            items={block.items}
            onChange={(items) => set({ items })}
            newItem={() => ({ value: "", label: "" })}
            addLabel="Ajouter une statistique"
            renderItem={(s, up) => (
              <div className="grid gap-2 sm:grid-cols-[8rem_1fr]">
                <TextInput
                  label="Valeur"
                  placeholder="66"
                  value={s.value}
                  onChange={(e) => up({ value: e.target.value })}
                />
                <TextInput
                  label="Libellé"
                  placeholder="cartes"
                  value={s.label}
                  onChange={(e) => up({ label: e.target.value })}
                />
              </div>
            )}
          />
        </div>
      );

    case "timeline":
      return (
        <div className="space-y-3">
          <TextInput
            label="Titre du bloc"
            value={block.title}
            onChange={(e) => set({ title: e.target.value })}
          />
          <ListEditor
            items={block.steps}
            onChange={(steps) => set({ steps })}
            newItem={() => ({ label: "", date: "" })}
            addLabel="Ajouter une étape"
            renderItem={(s, up) => (
              <div className="grid gap-2 sm:grid-cols-2">
                <TextInput
                  label="Étape"
                  value={s.label}
                  onChange={(e) => up({ label: e.target.value })}
                />
                <TextInput
                  label="Date"
                  placeholder="Juin 2026"
                  value={s.date}
                  onChange={(e) => up({ date: e.target.value })}
                />
              </div>
            )}
          />
        </div>
      );

    case "playtesters":
      return (
        <TextArea
          label="Testeurs (un par ligne)"
          rows={8}
          value={block.names}
          onChange={(e) => set({ names: e.target.value })}
          hint="Le titre « Merci aux N testeurs » se met à jour tout seul."
        />
      );
  }
}

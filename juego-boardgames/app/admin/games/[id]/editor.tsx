"use client";

import Link from "next/link";
import React, { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { newBlock } from "@/lib/defaults";
import {
  AUTHORS,
  BLOCK_LABELS,
  BLOCK_TYPES,
  hasTone,
  type Block,
  type BlockType,
  type Game,
  type Tone,
} from "@/lib/types";
import { slugify, uid } from "@/lib/utils";
import { deleteGameAction, saveGameAction } from "../../actions";
import BlockEditor, { blockSummary } from "../../block-editors";
import { ImageField } from "../../image-picker";
import {
  Card,
  IconButton,
  RICH_HINT,
  SmallButton,
  TextArea,
  TextInput,
  Toggle,
  ToneToggle,
} from "../../ui";

const strip = (g: Game) => JSON.stringify({ ...g, updatedAt: "" });

export default function Editor({ initial }: { initial: Game }) {
  const [game, setGame] = useState<Game>(initial);
  const [saved, setSaved] = useState<Game>(initial);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [addType, setAddType] = useState<BlockType>("textImage");
  const [message, setMessage] = useState<{ ok: boolean; text: string; conflict?: boolean } | null>(null);
  const [pending, startTransition] = useTransition();

  const dirty = useMemo(() => strip(game) !== strip(saved), [game, saved]);
  const previewKey = `jg-preview-${initial.id}`;

  // brouillon partagé avec l'onglet d'aperçu
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      try {
        localStorage.setItem(previewKey, JSON.stringify(game));
      } catch {}
    }, 300);
    return () => clearTimeout(timer.current);
  }, [game, previewKey]);

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const patch = (p: Partial<Game>) => setGame((g) => ({ ...g, ...p }));
  const setBlocks = (blocks: Block[]) => patch({ blocks });
  const updateBlock = (b: Block) =>
    setBlocks(game.blocks.map((x) => (x.id === b.id ? b : x)));
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= game.blocks.length) return;
    const c = [...game.blocks];
    [c[i], c[j]] = [c[j], c[i]];
    setBlocks(c);
  };
  const toggleOpen = (id: string) =>
    setOpen((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  const addBlock = () => {
    const last = [...game.blocks].reverse().find(hasTone);
    const tone: Tone = last && last.tone === "white" ? "green" : "white";
    const b = newBlock(addType, tone);
    // avant le formulaire de contact s'il est en dernier
    const blocks = [...game.blocks];
    const lastBlock = blocks[blocks.length - 1];
    if (lastBlock?.type === "contact" && addType !== "contact") {
      blocks.splice(blocks.length - 1, 0, b);
    } else blocks.push(b);
    setBlocks(blocks);
    setOpen((s) => new Set(s).add(b.id));
  };

  const alternate = () => {
    let next: Tone = "white";
    setBlocks(
      game.blocks.map((b) => {
        if (!hasTone(b)) return b;
        const out = { ...b, tone: next } as Block;
        next = next === "white" ? "green" : "white";
        return out;
      }),
    );
  };

  const save = (force = false) => {
    setMessage(null);
    startTransition(async () => {
      const res = await saveGameAction(game, saved.updatedAt, force);
      if (res.ok) {
        // on adopte la version normalisée par le serveur (même ordre de champs, valeurs nettoyées)
        setSaved(res.game);
        setGame(res.game);
        setMessage({ ok: true, text: "Enregistré. Le site est à jour." });
      } else {
        setMessage({ ok: false, text: res.error, conflict: res.conflict });
      }
    });
  };

  const preview = () => {
    try {
      localStorage.setItem(previewKey, JSON.stringify(game));
    } catch {}
    window.open(`/admin/games/${game.id}/preview`, "_blank");
  };

  return (
    <div className="pb-24">
      {/* Barre d'actions */}
      <div className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-2.5">
          <Link href="/admin" className="text-sm text-gray-600 hover:underline">
            ← Jeux
          </Link>
          <span className="min-w-0 flex-1 truncate font-semibold">{game.name || "Sans nom"}</span>
          {dirty && <span className="text-xs text-amber-700">Modifications non enregistrées</span>}
          <SmallButton onClick={preview}>Aperçu ↗</SmallButton>
          <SmallButton primary disabled={pending || !dirty} onClick={() => save()}>
            {pending ? "Enregistrement…" : "Enregistrer"}
          </SmallButton>
        </div>
        {message && (
          <div
            role="status"
            className={`border-t px-4 py-2 text-sm ${
              message.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"
            }`}
          >
            <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3">
              <span>{message.text}</span>
              {message.conflict && (
                <>
                  <SmallButton onClick={() => save(true)}>Écraser avec ma version</SmallButton>
                  <SmallButton onClick={() => window.location.reload()}>Recharger</SmallButton>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-6">
        <Card title="Publication">
          <div className="grid gap-4 sm:grid-cols-2">
            <Toggle
              checked={game.published}
              onChange={(v) => patch({ published: v, featured: v ? game.featured : false })}
              label="Publié"
              hint="Visible sur le site, dans le menu et les listes."
            />
            <Toggle
              checked={game.featured}
              disabled={!game.published}
              onChange={(v) => patch({ featured: v })}
              label="À la une sur l'accueil"
              hint="Un seul jeu à la fois : celui-ci remplacera l'actuel."
            />
            <label className="block text-sm font-medium text-gray-700">
              Statut
              <select
                value={game.status}
                onChange={(e) => patch({ status: e.target.value as Game["status"] })}
                className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
              >
                <option value="prototype">Prototype (en cours)</option>
                <option value="finished">Terminé</option>
              </select>
              <span className="mt-1 block text-xs font-normal text-gray-500">
                Détermine la section dans la page « Jeux ».
              </span>
            </label>
            <TextInput
              label="Adresse de la page"
              value={game.slug}
              onChange={(e) => patch({ slug: slugify(e.target.value) })}
              hint={`Le jeu sera sur /${game.slug || "…"} — changer l'adresse casse les anciens liens.`}
            />
          </div>
        </Card>

        <Card title="En-tête de la page">
          <div className="space-y-4">
            <TextInput
              label="Nom du jeu"
              value={game.name}
              onChange={(e) => patch({ name: e.target.value })}
              hint="Affiché dans le menu, le pied de page et les listes."
            />
            <div className="grid gap-4 sm:grid-cols-3">
              <TextInput
                label="Grand titre – ligne 1"
                value={game.titleLine1}
                onChange={(e) => patch({ titleLine1: e.target.value })}
              />
              <TextInput
                label="Grand titre – ligne 2"
                value={game.titleLine2}
                onChange={(e) => patch({ titleLine2: e.target.value })}
              />
              <label className="block text-sm font-medium text-gray-700">
                Taille du titre
                <select
                  value={game.titleSize}
                  onChange={(e) => patch({ titleSize: e.target.value as Game["titleSize"] })}
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="auto">Automatique</option>
                  <option value="normal">Grande</option>
                  <option value="small">Réduite (titres longs)</option>
                </select>
              </label>
            </div>
            <ImageField
              label="Logo / image du jeu"
              value={game.logo}
              onChange={(v) => patch({ logo: v })}
              hint="Utilisé dans l'en-tête, les listes et la une."
            />
            <TextArea
              label="Description"
              rows={6}
              value={game.description}
              onChange={(e) => patch({ description: e.target.value })}
              hint={RICH_HINT}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <span className="mb-1 block text-sm font-medium text-gray-700">Auteur(s)</span>
                <div className="flex gap-4">
                  {AUTHORS.map((a) => (
                    <label key={a} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        className="h-4 w-4 accent-[#58937E]"
                        checked={game.authors.includes(a)}
                        onChange={(e) =>
                          patch({
                            authors: e.target.checked
                              ? [...game.authors, a]
                              : game.authors.filter((x) => x !== a),
                          })
                        }
                      />
                      {a}
                    </label>
                  ))}
                </div>
              </div>
              <TextInput
                label="Réalisation (dates)"
                value={game.dates}
                onChange={(e) => patch({ dates: e.target.value })}
                hint="Ex. « 2025 – 2026 ». La 1re année sert à trier les jeux (récents en premier)."
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <TextInput label="Joueurs" value={game.players} onChange={(e) => patch({ players: e.target.value })} />
              <TextInput label="Durée" value={game.time} onChange={(e) => patch({ time: e.target.value })} />
              <TextInput label="Âge" value={game.age} onChange={(e) => patch({ age: e.target.value })} />
            </div>
          </div>
        </Card>

        <Card
          title="Contenu de la page"
          right={<SmallButton onClick={alternate}>Alterner vert / blanc</SmallButton>}
        >
          <p className="mb-4 text-sm text-gray-600">
            Les blocs s&apos;affichent dans cet ordre, sous l&apos;en-tête. Utilise
            ↑ ↓ pour les réordonner et le sélecteur pour choisir leur couleur.
          </p>
          <ul className="space-y-3">
            {game.blocks.map((b, i) => {
              const isOpen = open.has(b.id);
              return (
                <li key={b.id} className="rounded-xl border border-gray-200">
                  <div className="flex flex-wrap items-center gap-2 px-3 py-2">
                    <button
                      type="button"
                      onClick={() => toggleOpen(b.id)}
                      className="flex min-w-0 flex-1 items-center gap-2 text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="text-gray-400">{isOpen ? "▾" : "▸"}</span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold">{BLOCK_LABELS[b.type]}</span>
                        <span className="block truncate text-xs text-gray-500">{blockSummary(b)}</span>
                      </span>
                    </button>
                    {hasTone(b) && (
                      <ToneToggle value={b.tone} onChange={(tone) => updateBlock({ ...b, tone } as Block)} />
                    )}
                    <div className="flex">
                      <IconButton label="Monter" onClick={() => move(i, -1)} disabled={i === 0}>
                        ↑
                      </IconButton>
                      <IconButton
                        label="Descendre"
                        onClick={() => move(i, 1)}
                        disabled={i === game.blocks.length - 1}
                      >
                        ↓
                      </IconButton>
                      <IconButton
                        label="Dupliquer"
                        onClick={() => {
                          const copy = { ...structuredClone(b), id: uid() } as Block;
                          const c = [...game.blocks];
                          c.splice(i + 1, 0, copy);
                          setBlocks(c);
                          setOpen((s) => new Set(s).add(copy.id));
                        }}
                      >
                        ⧉
                      </IconButton>
                      <IconButton
                        label="Supprimer"
                        danger
                        onClick={() => {
                          if (confirm("Supprimer ce bloc ?"))
                            setBlocks(game.blocks.filter((x) => x.id !== b.id));
                        }}
                      >
                        ✕
                      </IconButton>
                    </div>
                  </div>
                  {isOpen && (
                    <div className="border-t border-gray-100 p-4">
                      <BlockEditor block={b} onChange={updateBlock} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          {game.blocks.length === 0 && (
            <p className="text-sm text-gray-500">Aucun bloc : la page n&apos;affichera que l&apos;en-tête.</p>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <select
              value={addType}
              onChange={(e) => setAddType(e.target.value as BlockType)}
              className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm"
            >
              {BLOCK_TYPES.map((t) => (
                <option key={t} value={t}>
                  {BLOCK_LABELS[t]}
                </option>
              ))}
            </select>
            <SmallButton primary onClick={addBlock}>
              + Ajouter le bloc
            </SmallButton>
          </div>
        </Card>

        <Card title="Zone sensible">
          <p className="mb-3 text-sm text-gray-600">
            Supprimer définitivement ce jeu et sa page. Pour le masquer seulement, décoche « Publié ».
          </p>
          <button
            type="button"
            onClick={() => {
              if (confirm(`Supprimer définitivement « ${game.name} » ?`)) {
                startTransition(() => deleteGameAction(game.id));
              }
            }}
            className="rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
          >
            Supprimer ce jeu
          </button>
        </Card>
      </main>
    </div>
  );
}

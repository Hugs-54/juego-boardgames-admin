"use client";

import React from "react";
import type { Tone } from "@/lib/types";

export const inputCls =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#58937E] focus:outline-none focus:ring-2 focus:ring-[#58937E]/30";

export function Field(props: {
  label: string;
  hint?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${props.className ?? ""}`}>
      <span className="mb-1 block text-sm font-medium text-gray-700">
        {props.label}
      </span>
      {props.children}
      {props.hint && (
        <span className="mt-1 block text-xs text-gray-500">{props.hint}</span>
      )}
    </label>
  );
}

export function TextInput(
  props: React.InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    hint?: React.ReactNode;
    wrapperClassName?: string;
  },
) {
  const { label, hint, wrapperClassName, ...rest } = props;
  return (
    <Field label={label} hint={hint} className={wrapperClassName}>
      <input {...rest} className={inputCls} />
    </Field>
  );
}

export function TextArea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    label: string;
    hint?: React.ReactNode;
    wrapperClassName?: string;
  },
) {
  const { label, hint, wrapperClassName, ...rest } = props;
  return (
    <Field label={label} hint={hint} className={wrapperClassName}>
      <textarea rows={5} {...rest} className={inputCls} />
    </Field>
  );
}

export const RICH_HINT = (
  <>
    Un retour à la ligne = une nouvelle ligne. <code>**gras**</code> ·{" "}
    <code>[texte du lien](https://…)</code>
  </>
);

export function Toggle(props: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  hint?: string;
  disabled?: boolean;
}) {
  return (
    <label
      className={`flex items-start gap-3 ${
        props.disabled ? "opacity-50" : "cursor-pointer"
      }`}
    >
      <input
        type="checkbox"
        checked={props.checked}
        disabled={props.disabled}
        onChange={(e) => props.onChange(e.target.checked)}
        className="mt-1 h-4 w-4 accent-[#58937E]"
      />
      <span>
        <span className="block text-sm font-medium text-gray-800">
          {props.label}
        </span>
        {props.hint && (
          <span className="block text-xs text-gray-500">{props.hint}</span>
        )}
      </span>
    </label>
  );
}

export function ToneToggle(props: { value: Tone; onChange: (t: Tone) => void }) {
  const opt = (t: Tone, label: string, swatch: string) => (
    <button
      type="button"
      onClick={() => props.onChange(t)}
      aria-pressed={props.value === t}
      className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium transition ${
        props.value === t
          ? "bg-[#58937E] text-white"
          : "bg-white text-gray-600 hover:bg-gray-50"
      }`}
    >
      <span
        className="inline-block h-3 w-3 rounded-full border border-gray-300"
        style={{ backgroundColor: swatch }}
      />
      {label}
    </button>
  );
  return (
    <div className="inline-flex overflow-hidden rounded-lg border border-gray-300">
      {opt("green", "Vert", "#58937E")}
      {opt("white", "Blanc", "#FFFFFF")}
    </div>
  );
}

export function IconButton(props: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={props.label}
      aria-label={props.label}
      disabled={props.disabled}
      onClick={props.onClick}
      className={`rounded-md px-2 py-1 text-sm transition disabled:opacity-30 ${
        props.danger
          ? "text-red-600 hover:bg-red-50"
          : "text-gray-600 hover:bg-gray-100"
      }`}
    >
      {props.children}
    </button>
  );
}

export function SmallButton(
  props: React.ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean },
) {
  const { primary, className, ...rest } = props;
  return (
    <button
      type="button"
      {...rest}
      className={`rounded-lg px-3 py-1.5 text-sm font-medium transition disabled:opacity-50 ${
        primary
          ? "bg-[#58937E] text-white hover:bg-[#4a7e6b]"
          : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
      } ${className ?? ""}`}
    />
  );
}

export function Card(props: {
  title: string;
  children: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-bree text-xl text-[#58937E]">{props.title}</h2>
        {props.right}
      </div>
      {props.children}
    </section>
  );
}

/** Édition d'une liste d'éléments (ajout, suppression, déplacement). */
export function ListEditor<T>(props: {
  items: T[];
  onChange: (items: T[]) => void;
  newItem: () => T;
  addLabel: string;
  renderItem: (item: T, update: (patch: Partial<T>) => void, index: number) => React.ReactNode;
  min?: number;
}) {
  const { items, onChange } = props;
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const copy = [...items];
    [copy[i], copy[j]] = [copy[j], copy[i]];
    onChange(copy);
  };
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="rounded-xl border border-gray-200 bg-gray-50/60 p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">#{i + 1}</span>
            <div className="flex">
              <IconButton label="Monter" onClick={() => move(i, -1)} disabled={i === 0}>
                ↑
              </IconButton>
              <IconButton
                label="Descendre"
                onClick={() => move(i, 1)}
                disabled={i === items.length - 1}
              >
                ↓
              </IconButton>
              <IconButton
                label="Supprimer"
                danger
                disabled={items.length <= (props.min ?? 0)}
                onClick={() => onChange(items.filter((_, k) => k !== i))}
              >
                ✕
              </IconButton>
            </div>
          </div>
          {props.renderItem(
            item,
            (patch) =>
              onChange(items.map((x, k) => (k === i ? { ...x, ...patch } : x))),
            i,
          )}
        </div>
      ))}
      <SmallButton onClick={() => onChange([...items, props.newItem()])}>
        + {props.addLabel}
      </SmallButton>
    </div>
  );
}

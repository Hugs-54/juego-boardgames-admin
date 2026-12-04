"use client";

import { useFormState, useFormStatus } from "react-dom";
import { createGameAction, type FormState } from "./actions";

const initial: FormState = {};

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-xl bg-[#58937E] px-5 py-2 font-semibold text-white hover:bg-[#4a7e6b] disabled:opacity-60"
    >
      {pending ? "Création…" : "Créer"}
    </button>
  );
}

export default function NewGameForm() {
  const [state, action] = useFormState(createGameAction, initial);
  return (
    <form action={action} className="flex flex-wrap items-start gap-3">
      <div className="min-w-[14rem] flex-1">
        <input
          name="name"
          placeholder="Nom du nouveau jeu"
          required
          maxLength={120}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-[#58937E] focus:outline-none focus:ring-2 focus:ring-[#58937E]/30"
        />
        {state.error && <p className="mt-1 text-sm text-red-600">{state.error}</p>}
      </div>
      <Submit />
      <p className="w-full text-xs text-gray-500">
        Le jeu est créé en brouillon : il ne sera visible sur le site qu&apos;une
        fois publié.
      </p>
    </form>
  );
}

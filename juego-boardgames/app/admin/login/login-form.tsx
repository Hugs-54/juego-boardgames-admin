"use client";

import { useFormState, useFormStatus } from "react-dom";
import { loginAction, type FormState } from "../actions";

const initial: FormState = {};

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-xl bg-[#58937E] py-2.5 font-semibold text-white hover:bg-[#4a7e6b] disabled:opacity-60"
    >
      {pending ? "Connexion…" : "Se connecter"}
    </button>
  );
}

export default function LoginForm() {
  const [state, action] = useFormState(loginAction, initial);

  return (
    <form action={action} className="space-y-4">
      <label className="block text-sm font-medium">
        Identifiant
        <input
          name="username"
          type="text"
          autoComplete="username"
          required
          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-[#58937E] focus:outline-none focus:ring-2 focus:ring-[#58937E]/30"
        />
      </label>
      <label className="block text-sm font-medium">
        Mot de passe
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-[#58937E] focus:outline-none focus:ring-2 focus:ring-[#58937E]/30"
        />
      </label>
      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}
      <Submit />
    </form>
  );
}

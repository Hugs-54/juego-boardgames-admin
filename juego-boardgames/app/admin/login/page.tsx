import { authConfigured } from "@/lib/auth";
import LoginForm from "./login-form";

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-sm px-4 py-16">
      <div className="rounded-2xl bg-white p-6 shadow-md border border-gray-100">
        <h1 className="font-bree text-2xl text-[#58937E] mb-1">Connexion</h1>
        <p className="text-sm text-gray-500 mb-6">Espace réservé à Ju&amp;Go.</p>
        {!authConfigured() && (
          <p className="mb-4 rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm text-amber-800">
            La connexion n&apos;est pas encore configurée : renseigne les
            variables <code>ADMIN_USERNAME</code>, <code>ADMIN_PASSWORD</code>{" "}
            et <code>AUTH_SECRET</code>.
          </p>
        )}
        <LoginForm />
      </div>
    </main>
  );
}

import { Logo } from "@/components/logo";
import { PeekingPets } from "@/components/pets";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-paws flex min-h-dvh flex-col items-center px-4 py-10">
      <Logo className="text-lg" />
      <main className="mt-6 w-full max-w-md">
        <PeekingPets className="relative z-10 mx-auto -mb-2 w-56" />
        {children}
      </main>
    </div>
  );
}

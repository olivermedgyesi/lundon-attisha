import Nav from "@/app/nav";
import { siteConfig } from "@/app/site.config";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <h1 className="text-3xl font-medium lowercase tracking-tight sm:text-4xl">
          {siteConfig.name}.
        </h1>

        <p className="mt-5 max-w-xl text-balance text-lg font-normal italic leading-relaxed text-neutral-600 sm:text-xl">
          {siteConfig.tagline}
        </p>
      </div>

      <Nav />
    </main>
  );
}

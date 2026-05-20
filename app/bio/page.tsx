import Nav from "@/app/nav";

export default function Bio() {
  return (
    <main className="flex min-h-screen flex-col">
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <div className="max-w-xl">
          <p className="text-base font-light leading-relaxed text-neutral-500">
            About lundon attisha.
          </p>
        </div>
      </div>

      <Nav />
    </main>
  );
}

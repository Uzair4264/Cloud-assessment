export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-between px-6 py-16">
      <div className="text-2xl tracking-widest font-semibold">
        NEXT<span className="text-neutral-500">.js</span>
      </div>

      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Next.js Docker Assessment
        </h1>
        <p className="mt-4 text-neutral-400 text-lg">
          Deployed by: Uzair
        </p>
      </div>

      <div className="flex gap-3">
        <button className="bg-white text-black rounded-full px-5 py-2 text-sm font-medium">
          ▲ Deploy Now
        </button>
        <button className="border border-neutral-700 text-white rounded-full px-5 py-2 text-sm font-medium">
          Documentation
        </button>
      </div>
    </main>
  );
}

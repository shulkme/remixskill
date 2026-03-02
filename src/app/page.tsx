export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <section className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="w-full max-w-7xl mx-auto flex flex-col items-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-center leading-tight">
            Remix your skills.
            <br />
            Redefine your future.
          </h1>
          <p className="mt-6 text-base sm:text-lg md:text-xl text-white/55 text-center max-w-xl sm:max-w-2xl md:max-w-3xl font-sans">
            Embrace the wave of AI, reshape your capabilities, and then stay
            ahead in the era of artificial intelligence.
          </p>
        </div>
      </section>
      <footer className="py-6 text-center text-sm text-white/55 font-sans">
        Made with 🌪️ by{" "}
        <a
          href="https://github.com/shulkme"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/80 hover:text-white transition-colors underline underline-offset-2"
        >
          Shulk
        </a>
      </footer>
    </div>
  );
}

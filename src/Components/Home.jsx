
export default function Home() {
    return (
        <section id="home" className="relative grid min-h-screen items-center overflow-hidden px-6 pt-24 md:grid-cols-2 md:px-10">
            {/* orange glow */}
            <div className="pointer-events-none absolute -left-40 top-1/2 h-[800px] w-[800px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.8),transparent_70%)]" />
            {/* your image goes here */}
            <div className="relative z-10 mx-auto w-full max-w-md">
                <img
                    src="/me.jpeg"
                    alt="Agnes"
                    className="h-[420px] w-full rounded-3xl object-cover md:h-[600px]"
                />
            </div>

            <div className="relative z-10 flex flex-col items-center gap-5 py-10 text-center md:items-end md:text-right">

                <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-widest text-white/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                    Available for projects
                </span>

                <p className="text-white/70">Hello, I'm</p>
                <h1 className="font-serif text-5xl leading-tight md:text-6xl">
                    Agnes Consaca <span className="italic text-orange-500">Bojaxhili R</span>
                </h1>

                <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                    Passionate Full-Stack Developer
                </p>

                <p className="max-w-md text-white/70">
                    Creating responsive, user-friendly web applications using JS, Java and
                    modern web technologies.
                </p>

                <div className="mt-2 flex gap-3">
                    <a
                        href="#projects"
                        className="rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-orange-400"
                    >
                        My work →
                    </a>
                    <a
                        href="#contact"
                        className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm transition hover:bg-white/10"
                    >
                        ✉ Contact Me
                    </a>
                    <a
                        href="/resume.pdf"
                        download
                        className="rounded-full border border-orange-500 px-6 py-3 text-sm text-orange-400 transition hover:bg-orange-500/10"
                    >
                        ⬇ Resume(download)
                    </a>
                </div>
            </div>
        </section>
    );
}
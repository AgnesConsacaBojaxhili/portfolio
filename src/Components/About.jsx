export default function About() {
  return (
    <section id="about" className="grid min-h-screen items-center gap-10 px-6 pt-28 md:grid-cols-2 md:px-10">
      {/* your image goes here */}
      <div className="mx-auto h-80 w-80 rounded-full " />
      

      <div className="flex flex-col gap-4">
        <h2 className="font-serif text-4xl">
          Agnes Consaca <span className="italic text-orange-500">Bojaxhili R</span>
        </h2>
        <p className="max-w-lg text-white/70">
          Passionate Front-end Developer creating responsive, user-friendly web
          applications using JS, Java and modern web technologies.
        </p>
        <p className="text-white/70">Bengaluru, Karnataka</p>
        <p className="text-white/70">📬 ajovita470@gmail.com</p>
      </div>
    </section>
  );
}
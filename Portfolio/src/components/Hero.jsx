function Hero() {
  return (
    <section className="pt-16 pb-20 sm:pt-24 sm:pb-28">
      <h1 className="font-display font-medium text-ink leading-[1.08] max-w-[16ch]" style={{ fontSize: "clamp(2.5rem, 7vw, 4.75rem)" }}>
        I build full-stack apps and applied AI systems.
      </h1>
      <p className="mt-8 max-w-xl text-ink-muted text-body-lg">
        I'm Razvan, a Computer Science graduate from Dublin City University with a Master's in Artificial Intelligence.
        My work ranges from React frontends and Python APIs to LLM agents and ML pipelines. I'm looking for graduate
        roles in software engineering or applied AI.
      </p>
      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <a href="#projects" className="text-terracotta underline underline-offset-4 hover:text-ink transition-colors">
          See projects
        </a>
        <a href="#contact" className="text-ink-muted underline underline-offset-4 hover:text-ink transition-colors">
          Get in touch
        </a>
      </p>
    </section>
  );
}

export default Hero;

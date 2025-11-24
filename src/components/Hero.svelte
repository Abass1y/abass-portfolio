<script>
  import { onMount } from "svelte";
  import { gsap } from "gsap";

  let heroEl;
  let mouseX = 0;
  let mouseY = 0;

  function handleMouseMove(event) {
    if (!heroEl) return;
    const rect = heroEl.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    mouseX = x;
    mouseY = y;
  }

  // Parallax styles
  $: parallaxStyle1 = `transform: translate3d(${mouseX * 0.02}px, ${mouseY * 0.02}px, 0);`;
  $: parallaxStyle2 = `transform: translate3d(${mouseX * -0.015}px, ${mouseY * -0.015}px, 0);`;

  onMount(() => {
    const tl = gsap.timeline();

    tl.from(heroEl, {
      opacity: 0,
      y: 40,
      duration: 0.6,
      ease: "power3.out"
    });

    const items = heroEl.querySelectorAll(".hero-stagger");

    tl.from(
      items,
      {
        opacity: 0,
        y: 20,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.12
      },
      "-=0.3"
    );
  });
</script>

<section
  id="home"
  bind:this={heroEl}
  on:mousemove={handleMouseMove}
  class="relative grid md:grid-cols-[2fr,1fr] items-center gap-10 bg-white/90 dark:bg-slate-900/90 rounded-3xl p-8 md:p-12 shadow-xl dark:shadow-2xl shadow-slate-900/10 dark:shadow-black/40 mb-12 overflow-hidden transition-colors duration-300"
 >
  <!-- 🎨 Parallax background blobs (أوضح وأقوى) -->
  <div class="pointer-events-none absolute inset-0 -z-10">
    <!-- Blob 1 -->
    <div
      style={parallaxStyle1}
      class="absolute -top-32 -left-24 h-72 w-72 rounded-[999px] bg-gradient-to-tr from-indigo-500/70 via-purple-500/60 to-sky-400/60 blur-3xl"
    />
    <!-- Blob 2 -->
    <div
      style={parallaxStyle2}
      class="absolute -bottom-40 -right-10 h-80 w-80 rounded-[999px] bg-gradient-to-tr from-emerald-400/70 via-teal-400/60 to-cyan-400/60 blur-3xl"
    />
    <!-- Blob 3 في النص خفيفة -->
    <div
      style={parallaxStyle2}
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-[999px] bg-indigo-500/25 dark:bg-indigo-400/20 blur-2xl"
    />
  </div>

  <!-- Text -->
  <div class="space-y-4 hero-stagger">
    <p class="uppercase tracking-[0.25em] text-xs text-indigo-500 dark:text-indigo-300">
      Frontend Developer
    </p>

    <h1 class="text-4xl md:text-5xl font-bold leading-tight text-slate-900 dark:text-slate-50">
      Hi, I'm <span class="text-indigo-500 dark:text-indigo-400">Abbas</span> 👋
    </h1>

    <p class="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
      I build modern, animated web experiences using JavaScript, Svelte, and clean UI design.
      I love creating smooth interactions and interfaces that feel professional, fast, and easy to use.
    </p>

    <!-- Buttons row -->
    <div class="hero-stagger flex flex-wrap gap-3 pt-3">
      <a
        href="#projects"
        class="px-5 py-2 rounded-full bg-indigo-600 text-white text-sm shadow-lg shadow-indigo-600/40 hover:bg-indigo-500 transition"
      >
        View Projects
      </a>

      <a
        href="#contact"
        class="px-5 py-2 rounded-full border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm hover:bg-slate-100 dark:hover:bg-slate-800/60 transition"
      >
        Contact Me
      </a>

      <a
        href="/Abbas-CV.pdf"
        target="_blank"
        class="px-5 py-2 rounded-full bg-slate-900 text-slate-100 text-sm border border-slate-700 hover:bg-slate-800 hover:border-indigo-400 hover:text-indigo-200 transition dark:bg-slate-800 dark:text-slate-100"
      >
        Download CV
      </a>
    </div>

    <!-- Social links -->
    <div class="hero-stagger flex flex-wrap items-center gap-4 pt-4 text-sm">
      <span class="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
        Find me online:
      </span>

      <div class="flex flex-wrap gap-3">
        <a
          href="https://github.com/Abass1y"
          target="_blank"
          class="inline-flex items-center gap-1 text-slate-700 dark:text-slate-200 hover:text-indigo-500 dark:hover:text-indigo-300 transition"
        >
          <span class="text-lg">🐙</span>
          <span class="underline underline-offset-4">GitHub</span>
        </a>

        <a
          href="https://www.linkedin.com/in/abass-shmal"
          target="_blank"
          class="inline-flex items-center gap-1 text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 transition"
        >
          <span class="text-lg">💼</span>
          <span class="underline underline-offset-4">LinkedIn</span>
        </a>

        <a
          href="https://t.me/abass_1y"
          target="_blank"
          class="inline-flex items-center gap-1 text-slate-700 dark:text-slate-200 hover:text-sky-500 dark:hover:text-sky-300 transition"
        >
          <span class="text-lg">📨</span>
          <span class="underline underline-offset-4">Telegram</span>
        </a>
      </div>
    </div>
  </div>

  <!-- Side card -->
  <div
    class="hero-stagger rounded-2xl border border-slate-200 dark:border-slate-700/70 bg-slate-50 dark:bg-slate-900/70 p-5 flex flex-col gap-3 transition-colors duration-300"
  >
    <span
      class="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-200"
    >
      <span class="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse"></span>
      Available for work
    </span>

    <p class="text-sm text-slate-700 dark:text-slate-300">
      Based in Iraq · interested in
      <span class="text-indigo-600 dark:text-indigo-300 font-medium">Frontend, Svelte, JavaScript</span>.
    </p>

    <p class="text-xs text-slate-500 dark:text-slate-400">
      Open to junior roles, internships, and remote opportunities.
    </p>
  </div>
</section>

<script>
  import { onMount } from "svelte";
  import { gsap } from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";

  gsap.registerPlugin(ScrollTrigger);

  let sectionEl;

  onMount(() => {
    gsap.from(sectionEl, {
      opacity: 0,
      y: 40,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionEl,
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    });
  });
</script>

<section
  id="contact"
  bind:this={sectionEl}
  class="py-14"
>
  <h2 class="text-2xl md:text-3xl font-semibold mb-4">Contact</h2>

  <p class="text-sm md:text-base text-slate-600 dark:text-slate-300 mb-6 max-w-2xl">
    Feel free to reach out if you want to collaborate, ask a question, or just say hi 👋
  </p>

  <div class="space-y-3 text-sm md:text-base">
    <!-- Email -->
    <a
      href="mailto:shmalabass@gmail.com"
      class="flex items-center gap-2 text-slate-700 dark:text-slate-200 hover:text-indigo-500 dark:hover:text-indigo-300 transition"
    >
      <span class="text-lg">📧</span>
      <span>
        <span class="font-medium">Email:</span>
        <span class="ml-1 underline underline-offset-4">shmalabass@gmail.com</span>
      </span>
    </a>

    <!-- Telegram -->
    <a
      href="https://t.me/abass_1y"
      target="_blank"
      class="flex items-center gap-2 text-slate-700 dark:text-slate-200 hover:text-sky-500 dark:hover:text-sky-300 transition"
    >
      <span class="text-lg">📨</span>
      <span>
        <span class="font-medium">Telegram:</span>
        <span class="ml-1 underline underline-offset-4">@abass_1y</span>
      </span>
    </a>

    <!-- Phone -->
    <div class="flex items-center gap-2 text-slate-700 dark:text-slate-200">
      <span class="text-lg">📱</span>
      <span>
        <span class="font-medium">Phone:</span>
        <span class="ml-1">+964 780 324 9975</span>
      </span>
    </div>

    <!-- GitHub -->
    <a
      href="https://github.com/Abass1y"
      target="_blank"
      class="flex items-center gap-2 text-slate-700 dark:text-slate-200 hover:text-indigo-500 dark:hover:text-indigo-300 transition"
    >
      <span class="text-lg">🐙</span>
      <span>
        <span class="font-medium">GitHub:</span>
        <span class="ml-1 underline underline-offset-4">Abass1y</span>
      </span>
    </a>

    <!-- LinkedIn -->
    <a
      href="https://www.linkedin.com/in/abass-shmal"
      target="_blank"
      class="flex items-center gap-2 text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 transition"
    >
      <span class="text-lg">💼</span>
      <span>
        <span class="font-medium">LinkedIn:</span>
        <span class="ml-1 underline underline-offset-4">Abbas Shmal</span>
      </span>
    </a>
  </div>
</section>

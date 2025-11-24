<script>
  const year = new Date().getFullYear();
</script>

<footer
  class="py-6 mt-4 border-t border-slate-200 dark:border-slate-800 text-xs md:text-sm text-slate-500 dark:text-slate-400"
>
  <div class="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-3">
    <p>
      © {year} <span class="font-semibold text-slate-700 dark:text-slate-200">Abbas</span>. All rights reserved.
    </p>

    <p class="flex items-center gap-1">
      <span>Built with</span>
      <span class="text-pink-500">♥</span>
      <span>using Svelte, Tailwind & GSAP.</span>
    </p>
  </div>
</footer>

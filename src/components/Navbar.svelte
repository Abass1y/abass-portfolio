<script>
  import { onMount } from "svelte";
  import { gsap } from "gsap";

  export let toggleTheme;
  export let isDark = true;

  let active = "home";
  let navEl;
  let buttonsEl;
  let logoEl;

  const sectionIds = ["home", "about", "skills", "projects", "experience", "contact"];

  function goTo(id) {
    active = id;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  const baseBtn =
    "px-3 py-1 rounded-full text-sm transition-colors transition-transform duration-200";
  const inactiveBtn =
    "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:-translate-y-[1px]";
  const activeBtn =
    "bg-indigo-600 text-white hover:bg-indigo-500 hover:-translate-y-[1px] shadow-md shadow-indigo-500/40";

  function updateActiveOnScroll() {
    const scrollY = window.scrollY;
    const offset = 140; // عشان ما يغيّر بدري

    let current = "home";

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;

      const rect = el.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const height = el.offsetHeight;

      if (scrollY + offset >= top && scrollY + offset < top + height) {
        current = id;
      }
    }

    active = current;
  }

  onMount(() => {
    const tl = gsap.timeline({
      defaults: { ease: "power4.out" }
    });

    // 1) navbar يظهر بهدوء
    tl.from(navEl, {
      opacity: 0,
      duration: 0.7
    });

    // 2) POP للّوجو (بدون ميلان)
    tl.from(
      logoEl,
      {
        x: -100,
        opacity: 0,
        scale: 1.3,
        duration: 1.0,
        ease: "back.out(1.8)"
      },
      "-=0.4"
    );

    // 3) الأزرار من اليمين
    const btns = buttonsEl.querySelectorAll("button");

    tl.from(
      btns,
      {
        opacity: 0,
        duration: 0.9,
        x: 70,
        stagger: 0.1,
        ease: "power3.out"
      },
      "-=0.6"
    );

    // ✅ تفعيل smooth anchor highlight حسب الـ scroll
    const handleScroll = () => updateActiveOnScroll();
    window.addEventListener("scroll", handleScroll);
    updateActiveOnScroll(); // أول مرّة

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  });
</script>

<header
  bind:this={navEl}
  class="sticky top-0 z-50 flex items-center justify-between gap-4 py-4 mb-6 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 px-2"
>
  <!-- 🔥 Logo -->
  <div
    bind:this={logoEl}
    class="text-indigo-600 dark:text-indigo-300 font-semibold tracking-[0.2em] uppercase text-sm cursor-default select-none transition-transform duration-200 hover:scale-105"
  >
    Abbas.dev
  </div>

  <!-- Buttons -->
  <nav bind:this={buttonsEl} class="flex flex-wrap items-center gap-2 text-sm">
    <button
      on:click={() => goTo("home")}
      class={`${baseBtn} ${active === "home" ? activeBtn : inactiveBtn}`}
    >
      Home
    </button>

    <button
      on:click={() => goTo("about")}
      class={`${baseBtn} ${active === "about" ? activeBtn : inactiveBtn}`}
    >
      About
    </button>

    <button
      on:click={() => goTo("skills")}
      class={`${baseBtn} ${active === "skills" ? activeBtn : inactiveBtn}`}
    >
      Skills
    </button>

    <button
      on:click={() => goTo("projects")}
      class={`${baseBtn} ${active === "projects" ? activeBtn : inactiveBtn}`}
    >
      Projects
    </button>

    <button
      on:click={() => goTo("experience")}
      class={`${baseBtn} ${active === "experience" ? activeBtn : inactiveBtn}`}
    >
      Experience
    </button>

    <button
      on:click={() => goTo("contact")}
      class={`${baseBtn} ${active === "contact" ? activeBtn : inactiveBtn}`}
    >
      Contact
    </button>

    <!-- Theme toggle -->
    <button
      on:click={toggleTheme}
      class="px-3 py-1 rounded-full border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors transition-transform duration-150 hover:-translate-y-[1px]"
      aria-label="Toggle theme"
    >
      {#if isDark}
        ☀️ Light
      {:else}
        🌙 Dark
      {/if}
    </button>
  </nav>
</header>

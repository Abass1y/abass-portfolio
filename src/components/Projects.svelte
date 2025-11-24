<script>
  import { onMount } from "svelte";
  import { gsap } from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";

  gsap.registerPlugin(ScrollTrigger);

  let sectionEl;

  const projects = [
    {
      title: "Modern Portfolio (Svelte)",
      description:
        "A modern personal portfolio built with Svelte and Tailwind, focusing on animations, clean layout, and smooth UX.",
      tech: ["Svelte", "Tailwind", "GSAP"],
      live: "#", // حط رابط الموقع هنا لما ترفعه (مثلاً Vercel)
      github: "#" // حط رابط الريبو من GitHub
    },
    {
      title: "Todo List Web App",
      description:
        "A simple but well-structured Todo app to practice DOM manipulation, state, and clean JavaScript code.",
      tech: ["JavaScript", "HTML", "CSS"],
      live: "#",
      github: "#"
    },
    {
      title: "Bank Management (C++)",
      description:
        "Console-based bank management system: add clients, update data, delete, and manage accounts using files.",
      tech: ["C++", "File Handling"],
      live: "",
      github: "#"
    },
    {
      title: "Users Explorer",
      description:
        "A small app that fetches users from an API and displays them in cards with search and error handling.",
      tech: ["JavaScript", "Fetch API"],
      live: "",
      github: "#"
    },
    {
      title: "Pharmacy Items Manager",
      description:
        "A desktop-style project concept to manage items, quantities, and prices, focusing on data structure and logic.",
      tech: ["C++", "Data Structures"],
      live: "",
      github: ""
    },
    {
      title: "Debt Tracker Concept App",
      description:
        "Idea for a Flutter app to track debts with amount, description, and optional store photo. UI and logic planned.",
      tech: ["Flutter", "Mobile UI"],
      live: "",
      github: ""
    }
  ];

  onMount(() => {
    const cards = sectionEl.querySelectorAll(".project-card");

    gsap.from(cards, {
      opacity: 0,
      y: 30,
      duration: 0.5,
      ease: "power3.out",
      stagger: 0.12,
      scrollTrigger: {
        trigger: sectionEl,
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    });
  });
</script>

<section
  id="projects"
  bind:this={sectionEl}
  class="py-14 border-b border-slate-800"
>
  <h2 class="text-2xl md:text-3xl font-semibold mb-3">Projects</h2>
  <p class="text-sm md:text-base text-slate-300 mb-6 max-w-2xl">
    A selection of projects and ideas that show my journey in web development, problem solving,
    and building real-world features.
  </p>

  <div class="grid md:grid-cols-2 gap-6">
    {#each projects as project}
      <article
        class="project-card rounded-2xl bg-slate-900/80 border border-slate-800 p-5 flex flex-col gap-3"
      >
        <div>
          <h3 class="font-semibold text-base md:text-lg text-slate-50">
            {project.title}
          </h3>
          <p class="text-sm text-slate-300 mt-1 leading-relaxed">
            {project.description}
          </p>
        </div>

        <!-- Tech Badges -->
        <div class="flex flex-wrap gap-2">
          {#each project.tech as tech}
            <span class="px-2.5 py-1 rounded-full bg-slate-800 text-[11px] uppercase tracking-wide text-slate-300">
              {tech}
            </span>
          {/each}
        </div>

        <!-- Links (GitHub / Live) -->
        <div class="mt-1 flex flex-wrap gap-3 text-sm">
          {#if project.github}
            <a
              href={project.github}
              target="_blank"
              class="inline-flex items-center gap-1 text-indigo-300 hover:text-indigo-200 underline underline-offset-4"
            >
              GitHub
            </a>
          {/if}

          {#if project.live}
            <a
              href={project.live}
              target="_blank"
              class="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200 underline underline-offset-4"
            >
              Live Demo
            </a>
          {/if}
        </div>
      </article>
    {/each}
  </div>
</section>

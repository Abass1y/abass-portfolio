<script>
  import { onMount } from "svelte";
  import { gsap } from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";

  gsap.registerPlugin(ScrollTrigger);

  let sectionEl;

  const skills = [
    "JavaScript",
    "Svelte",
    "Tailwind",
    "C++",
    "SQL",
    "Git",
    "HTML",
    "CSS"
  ];

  onMount(() => {
    const cards = sectionEl.querySelectorAll(".skill-card");

    gsap.from(cards, {
      opacity: 0,
      y: 30,
      duration: 0.5,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: {
        trigger: sectionEl,
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    });
  });
</script>

<section
  id="skills"
  bind:this={sectionEl}
  class="py-14 border-b border-slate-800"
>
  <h2 class="text-2xl md:text-3xl font-semibold mb-6">Skills</h2>

  <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-w-2xl">
    {#each skills as skill}
      <div
        class="skill-card text-center px-4 py-3 rounded-xl bg-slate-900/70 border border-slate-800 text-sm text-slate-200"
      >
        {skill}
      </div>
    {/each}
  </div>
</section>

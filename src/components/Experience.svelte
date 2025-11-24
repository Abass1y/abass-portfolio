<script>
  import { onMount } from "svelte";
  import { gsap } from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";

  gsap.registerPlugin(ScrollTrigger);

  let sectionEl;

  const items = [
    {
      year: "2024",
      title: "Computer Science Graduate",
      place: "Wasit University",
      description:
        "Completed my degree in Computer Science and started focusing seriously on software development and problem solving."
    },
    {
      year: "2024–2025",
      title: "Programming Bootcamps & Self-Study",
      place: "Online",
      description:
        "Joined coding camps and online courses to improve my skills in JavaScript, Svelte, C++, and databases."
    },
    {
      year: "Now",
      title: "Building Projects & Portfolio",
      place: "Personal Projects",
      description:
        "Creating real projects like this portfolio, JS apps, and C++ systems to prepare for my first strong role in tech."
    }
  ];

  onMount(() => {
    const cards = sectionEl.querySelectorAll(".exp-card");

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
  id="experience"
  bind:this={sectionEl}
  class="py-14 border-b border-slate-800"
>
  <h2 class="text-2xl md:text-3xl font-semibold mb-4">Experience & Learning Path</h2>

  <p class="text-sm md:text-base text-slate-300 mb-6 max-w-2xl">
    A quick look at my journey so far and how I'm actively improving my skills.
  </p>

  <div class="space-y-4">
    {#each items as item}
      <article
        class="exp-card flex gap-4 rounded-2xl bg-slate-900/80 border border-slate-800 p-4"
      >
        <div class="pt-1">
          <div class="text-xs font-semibold uppercase tracking-wide text-indigo-300">
            {item.year}
          </div>
        </div>

        <div class="space-y-1">
          <h3 class="text-sm md:text-base font-semibold text-slate-100">
            {item.title}
          </h3>
          <p class="text-xs text-slate-400">
            {item.place}
          </p>
          <p class="text-sm text-slate-300 leading-relaxed">
            {item.description}
          </p>
        </div>
      </article>
    {/each}
  </div>
</section>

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
  id="about"
  bind:this={sectionEl}
  class="py-14 border-b border-slate-800"
>
  <h2 class="text-2xl md:text-3xl font-semibold mb-4">About Me</h2>

  <div class="space-y-3 text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed">
    <p>
      I'm Abbas, a computer science graduate and a developer who enjoys building
      modern, animated web interfaces. I care about writing clean code and
      creating user experiences that feel simple and smooth.
    </p>

    <p>
      Recently, I've been focusing on <span class="text-indigo-300 font-medium">JavaScript, Svelte, Tailwind CSS</span>
      and improving my understanding of how things work under the hood: from frontend
      structure to data and problem solving.
    </p>

    <p>
      I'm constantly learning through bootcamps, courses, and personal projects,
      and I'm excited to join a team where I can grow, contribute, and keep improving every day.
    </p>
  </div>
</section>

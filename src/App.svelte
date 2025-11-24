<script>
  import { onMount } from "svelte";
  import Navbar from "./components/Navbar.svelte";
  import Hero from "./components/Hero.svelte";
  import About from "./components/About.svelte";
  import Skills from "./components/Skills.svelte";
  import Projects from "./components/Projects.svelte";
  import Experience from "./components/Experience.svelte";
  import Contact from "./components/Contact.svelte";
  import Footer from "./components/Footer.svelte";

  let isDark = true;

  onMount(() => {
    const stored = localStorage.getItem("theme");

    if (stored === "light") {
      isDark = false;
      document.documentElement.classList.remove("dark");
    } else {
      isDark = true;
      document.documentElement.classList.add("dark");
    }
  });

  function toggleTheme() {
    isDark = !isDark;

    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }
</script>

<div
  class="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300"
>
  <div class="max-w-5xl mx-auto px-4">
    <Navbar {toggleTheme} {isDark} />
    <Hero />
    <About />
    <Skills />
    <Projects />
    <Experience />
    <Contact />
  </div>

  <Footer />
</div>

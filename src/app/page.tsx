"use client";

import dynamic from "next/dynamic";
import { Download, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { useLanguage } from "@/context/LanguageContext";
import LiveDashboard from "@/components/LiveDashboard";
import Experience from "@/components/Experience";
import BankingProjects from "@/components/BankingProjects";
import EducationCredentials from "@/components/EducationCredentials";

// Lazy-load heavy 3D components to avoid blocking the initial HTML payload (improves Web Vitals LCP/FCP)
const Hero3D = dynamic(() => import("@/components/Hero3D"), { ssr: false });
const ProjectCarousel3D = dynamic(() => import("@/components/ProjectCarousel3D"), { ssr: false });
const SocialLinks3D = dynamic(() => import("@/components/SocialLinks3D"), { ssr: false });

const skillAccentClasses = [
  "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/25",
  "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-500/10 dark:text-purple-300 dark:border-purple-500/25",
  "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/25",
  "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/25",
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <section id="hero" className="w-full relative min-h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Hero3D />
        </div>

        <div className="z-10 flex flex-col items-center justify-center h-full text-center px-4 mt-20 pointer-events-none">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 mb-5 rounded-full bg-white/85 dark:bg-white/10 border border-gray-200 dark:border-white/15 text-gray-700 dark:text-gray-200 text-sm font-medium backdrop-blur-md shadow-sm">
            <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>{t.hero.location}</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 drop-shadow-lg text-gray-900 dark:text-white transition-colors">
            {t.hero.greeting} <span className="text-blue-700 dark:text-blue-500">{t.hero.name}</span>
          </h1>
          <p className="text-xl md:text-2xl text-green-600 dark:text-gray-200 max-w-2xl drop-shadow-md transition-colors font-medium">
            {t.hero.role}
          </p>
          <p className="mt-4 text-green-600 dark:text-gray-400 max-w-2xl mx-auto drop-shadow-md transition-colors font-medium leading-relaxed">
            {t.hero.description}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 pointer-events-auto">
            <a href="#case-studies" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors shadow-md">
              {t.hero.viewWork}
            </a>
            <a href="#contact" className="px-6 py-3 bg-white/90 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 text-gray-900 dark:text-white font-medium rounded-xl transition-colors border border-gray-300 dark:border-white/10 shadow-sm">
              {t.hero.hireMe}
            </a>
            <a
              href="/cv-stefan-cornelius.pdf"
              download="CV-Stefan-Cornelius.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/90 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 text-gray-900 dark:text-white font-medium rounded-xl transition-colors border border-gray-300 dark:border-white/10 shadow-sm"
            >
              <Download className="w-4 h-4" />
              {t.hero.downloadCv}
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="w-full max-w-6xl mx-auto px-4 py-24">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white transition-colors">{t.about.title}</h2>
          <p className="text-gray-700 dark:text-gray-400 leading-relaxed mb-4 transition-colors">
            {t.about.p1}
          </p>
          <p className="text-gray-700 dark:text-gray-400 leading-relaxed transition-colors">
            {t.about.p2}
          </p>
        </div>

        <div id="skills" className="scroll-mt-24">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white transition-colors">{t.about.coreCompetencies}</h3>
            <p className="text-gray-600 dark:text-gray-400 transition-colors">{t.about.skillsDescription}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.about.skillCategories.map((category, index) => (
              <div
                key={category.id}
                className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-6 rounded-2xl shadow-sm dark:shadow-none transition-colors"
              >
                <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white transition-colors">
                  {category.title}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-full text-xs md:text-sm font-medium border transition-colors ${skillAccentClasses[index % skillAccentClasses.length]}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <LiveDashboard />
      </section>

      <Experience />

      <BankingProjects />

      <section id="case-studies" className="w-full bg-gray-100 dark:bg-black/50 py-24 overflow-hidden transition-colors border-y border-gray-200 dark:border-transparent">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4 text-center text-gray-900 dark:text-white transition-colors">{t.projects.title}</h2>
          <p className="text-gray-600 dark:text-gray-400 text-center max-w-2xl mx-auto mb-12 transition-colors">
            {t.projects.description}
          </p>

          <div className="w-full rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 bg-white dark:bg-black/30 shadow-md dark:shadow-none backdrop-blur-sm transition-colors">
            <ProjectCarousel3D />
          </div>

        </div>
      </section>

      <EducationCredentials />

      <section id="socials" className="w-full py-16 bg-gray-50 dark:bg-black/40 border-t border-gray-200 dark:border-white/5 transition-colors">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white transition-colors">{t.socials.title}</h2>
            <p className="text-gray-600 dark:text-gray-400 transition-colors">
              {t.socials.description}
            </p>
          </div>
          <SocialLinks3D />
        </div>
      </section>

      <section id="contact" className="w-full max-w-3xl mx-auto px-4 py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white transition-colors">{t.contact.title}</h2>
          <p className="text-gray-600 dark:text-gray-400 transition-colors">
            {t.contact.description}
          </p>
        </div>

        <ContactForm />
      </section>

      <footer className="w-full border-t border-gray-200 dark:border-white/10 py-8 text-center text-gray-500 text-sm bg-white dark:bg-transparent transition-colors">
        <p>&copy; {new Date().getFullYear()} Stefan Cornelius. {t.footer.rights}</p>
        <p className="mt-2">{t.footer.builtWith}</p>
      </footer>
    </main>
  );
}

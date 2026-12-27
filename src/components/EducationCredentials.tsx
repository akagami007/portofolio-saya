"use client";

import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { Award, GraduationCap, Languages } from "lucide-react";

export default function EducationCredentials() {
  const { t } = useLanguage();

  return (
    <section
      id="credentials"
      className="w-full max-w-6xl mx-auto py-24 px-4 border-t border-gray-200 dark:border-white/10 transition-colors"
    >
      <div className="text-center mb-14">
        <motion.h2
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-4 text-gray-900 dark:text-white transition-colors"
        >
          {t.credentials.title}
        </motion.h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto transition-colors">
          {t.credentials.description}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-6 shadow-sm dark:shadow-none transition-colors flex flex-col"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {t.credentials.educationTitle}
            </h3>
          </div>
          <div className="space-y-2 mt-1">
            <p className="font-semibold text-gray-900 dark:text-white text-base">
              {t.credentials.education.degree}
            </p>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              {t.credentials.education.institution}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {t.credentials.education.alias}
            </p>
            <div className="pt-2">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300">
                {t.credentials.education.period}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-6 shadow-sm dark:shadow-none transition-colors"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-500/15 text-purple-600 dark:text-purple-400">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {t.credentials.certificationsTitle}
            </h3>
          </div>
          <ul className="space-y-3">
            {t.credentials.certifications.map((cert) => (
              <li
                key={cert.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/[0.04] border border-gray-200/80 dark:border-white/10"
              >
                <div>
                  <p className="font-semibold text-sm text-gray-900 dark:text-white">
                    {cert.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {cert.holder}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300 shrink-0">
                  {cert.year}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-6 shadow-sm dark:shadow-none transition-colors"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <Languages className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {t.credentials.languagesTitle}
            </h3>
          </div>
          <ul className="space-y-3">
            {t.credentials.languages.map((language) => (
              <li
                key={language.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/[0.04] border border-gray-200/80 dark:border-white/10"
              >
                <div>
                  <p className="font-semibold text-sm text-gray-900 dark:text-white">
                    {language.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {language.detail}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 shrink-0">
                  {language.level}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

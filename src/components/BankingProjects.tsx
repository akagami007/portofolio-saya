"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { BankingProjectCategory } from "@/locales/en";
import { motion } from "framer-motion";
import { Building2, Calendar, Globe, Landmark, Smartphone } from "lucide-react";

type FilterOption = "all" | BankingProjectCategory;

const categoryStyles: Record<BankingProjectCategory, { badge: string; icon: typeof Smartphone }> = {
  mobile: {
    badge: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/30",
    icon: Smartphone,
  },
  ibb: {
    badge: "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-500/30",
    icon: Landmark,
  },
  web: {
    badge: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30",
    icon: Globe,
  },
};

export default function BankingProjects() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  const items = t.bankingProjects.items;
  const filteredItems =
    activeFilter === "all"
      ? items
      : items.filter((item) => item.category === activeFilter);

  const filterTabs: { key: FilterOption; label: string }[] = [
    { key: "all", label: t.bankingProjects.filters.all },
    { key: "mobile", label: t.bankingProjects.filters.mobile },
    { key: "ibb", label: t.bankingProjects.filters.ibb },
    { key: "web", label: t.bankingProjects.filters.web },
  ];

  return (
    <section
      id="banking-projects"
      className="w-full max-w-6xl mx-auto py-24 px-4 border-t border-gray-200 dark:border-white/10 transition-colors"
    >
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/20 mb-4">
          <Building2 className="w-3.5 h-3.5" />
          PT. Infosys Solusi Terpadu
        </div>
        <motion.h2
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-4 text-gray-900 dark:text-white transition-colors"
        >
          {t.bankingProjects.title}
        </motion.h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto transition-colors">
          {t.bankingProjects.description}
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Filter banking projects">
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(tab.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                isActive
                  ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                  : "bg-white dark:bg-white/5 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-white/10 hover:border-blue-400 dark:hover:border-blue-400/50"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 shadow-sm dark:shadow-none transition-colors">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] text-xs uppercase tracking-wider text-gray-600 dark:text-gray-400">
              <th className="py-4 px-6 font-semibold">{t.bankingProjects.headers.project}</th>
              <th className="py-4 px-6 font-semibold">{t.bankingProjects.headers.category}</th>
              <th className="py-4 px-6 font-semibold whitespace-nowrap">{t.bankingProjects.headers.period}</th>
              <th className="py-4 px-6 font-semibold">{t.bankingProjects.headers.scope}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-white/10">
            {filteredItems.map((project) => {
              const style = categoryStyles[project.category];
              const CategoryIcon = style.icon;
              return (
                <tr
                  key={project.id}
                  className="hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-colors"
                >
                  <td className="py-4 px-6 font-semibold text-gray-900 dark:text-white align-top">
                    {project.name}
                  </td>
                  <td className="py-4 px-6 align-top whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${style.badge}`}
                    >
                      <CategoryIcon className="w-3.5 h-3.5" />
                      {t.bankingProjects.categoryLabels[project.category]}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400 align-top whitespace-nowrap">
                    {project.period}
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-700 dark:text-gray-300 leading-relaxed align-top">
                    {project.scope}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Grid View */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {filteredItems.map((project) => {
          const style = categoryStyles[project.category];
          const CategoryIcon = style.icon;
          return (
            <article
              key={project.id}
              className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-5 shadow-sm dark:shadow-none transition-colors"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="font-bold text-gray-900 dark:text-white text-base">
                  {project.name}
                </h3>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border shrink-0 ${style.badge}`}
                >
                  <CategoryIcon className="w-3 h-3" />
                  {t.bankingProjects.categoryLabels[project.category]}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 mb-3">
                <Calendar className="w-3.5 h-3.5" />
                <span>{project.period}</span>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                {project.scope}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

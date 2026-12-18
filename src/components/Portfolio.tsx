import React, { useEffect, useMemo, useState } from 'react';
import {
  FiArrowUpRight,
  FiChevronDown,
  FiCode,
  FiExternalLink,
  FiGithub,
  FiSearch,
  FiX,
} from 'react-icons/fi';
import { useLanguage } from '../contexts/LanguageContext';
import { AnimatedSection } from './AnimatedSection';
import {
  categories,
  categoryMap,
  projects,
  stats,
  type CategoryKey,
  type Project,
} from '../data/projects';

const base = import.meta.env.BASE_URL;
const coverUrl = (file: string) => `${base}${file}`;

type Filter = 'all' | CategoryKey;
type Sort = 'recent' | 'oldest' | 'name';

const PAGE = 12;

const formatDate = (iso: string, lang: 'ar' | 'en') => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', {
    year: 'numeric',
    month: 'short',
  });
};

export const Portfolio: React.FC = () => {
  const { language } = useLanguage();
  const lang = (language as 'ar' | 'en') || 'ar';
  const ar = lang === 'ar';

  const [active, setActive] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('recent');
  const [limit, setLimit] = useState(PAGE);
  const [selected, setSelected] = useState<Project | null>(null);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: projects.length };
    projects.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = projects.filter((p) => {
      const inCategory = active === 'all' || p.category === active;
      if (!inCategory) return false;
      if (!q) return true;
      return (
        p.title.ar.toLowerCase().includes(q) ||
        p.title.en.toLowerCase().includes(q) ||
        p.description.ar.toLowerCase().includes(q) ||
        p.description.en.toLowerCase().includes(q) ||
        p.repo.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    const sorted = [...list];
    if (sort === 'recent') sorted.sort((a, b) => b.updated.localeCompare(a.updated));
    if (sort === 'oldest') sorted.sort((a, b) => a.updated.localeCompare(b.updated));
    if (sort === 'name')
      sorted.sort((a, b) => a.title[lang].localeCompare(b.title[lang], lang === 'ar' ? 'ar' : 'en'));
    return sorted;
  }, [active, query, sort, lang]);

  const visible = filtered.slice(0, limit);
  const remaining = filtered.length - visible.length;

  useEffect(() => {
    setLimit(PAGE);
  }, [active, query, sort]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [selected]);

  const filters: { key: Filter; label: string; accent: string }[] = [
    { key: 'all', label: ar ? 'كل المشاريع' : 'All projects', accent: '#3b82f6' },
    ...categories.map((c) => ({ key: c.key as Filter, label: ar ? c.ar : c.en, accent: c.accent })),
  ];

  return (
    <section id="portfolio" className="py-20 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <AnimatedSection animation="fadeIn">
          <div className="text-center mb-10">
            <a
              href="https://github.com/Aboelyazed21"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 text-xs font-semibold text-gray-600 transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:border-blue-700"
            >
              <FiGithub className="text-sm" />
              <span dir="ltr">github.com/Aboelyazed21</span>
            </a>
            <h2 className="shine-text mt-5 text-4xl md:text-5xl font-bold mb-4">
              {ar ? 'معرض الأعمال' : 'Portfolio'}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {ar
                ? 'كل مشروع هنا مستودع حقيقي على GitHub. المشاريع مرتبة بالتصنيف، وأي مشروع عليه شارة «مباشر» يفتح نسخة تعمل الآن.'
                : 'Every project here is a real GitHub repository. Grouped by category, and anything marked live opens a working version you can click through.'}
            </p>
          </div>
        </AnimatedSection>

        {/* Stats */}
        <AnimatedSection animation="slideUp" delay={80}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-12">
            {[
              { value: stats.projects, label: ar ? 'مشروع منشور' : 'published projects' },
              { value: stats.live, label: ar ? 'ديمو حي يفتح' : 'live demos' },
              { value: stats.categories, label: ar ? 'تصنيف' : 'categories' },
              { value: stats.languages, label: ar ? 'لغة برمجة' : 'languages' },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-gray-200 bg-white px-4 py-4 text-center dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="text-3xl font-extrabold text-gray-900 dark:text-white tabular-nums" dir="ltr">
                  {s.value}
                </div>
                <div className="mt-1 text-xs font-medium text-gray-500 dark:text-gray-400">{s.label}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Toolbar */}
        <AnimatedSection animation="slideUp" delay={120}>
          <div className="mb-6 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={ar ? 'ابحث باسم المشروع أو التقنية…' : 'Search a project or a technology...'}
                className="w-full rounded-xl border border-gray-300 bg-white px-11 py-3 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                aria-label={ar ? 'بحث في المشاريع' : 'Search projects'}
              />
              <FiSearch
                className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-lg text-gray-400 ${
                  ar ? 'right-4' : 'left-4'
                }`}
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className={`absolute top-1/2 -translate-y-1/2 rounded-md p-1 text-gray-400 transition-colors hover:text-gray-700 dark:hover:text-gray-200 ${
                    ar ? 'left-3' : 'right-3'
                  }`}
                  aria-label={ar ? 'مسح البحث' : 'Clear search'}
                >
                  <FiX />
                </button>
              )}
            </div>

            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="w-full appearance-none rounded-xl border border-gray-300 bg-white py-3 px-11 text-sm font-medium text-gray-700 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 sm:w-52"
                aria-label={ar ? 'ترتيب المشاريع' : 'Sort projects'}
              >
                <option value="recent">{ar ? 'الأحدث أولاً' : 'Newest first'}</option>
                <option value="oldest">{ar ? 'الأقدم أولاً' : 'Oldest first'}</option>
                <option value="name">{ar ? 'الاسم أبجدياً' : 'Name A–Z'}</option>
              </select>
              <FiChevronDown
                className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-lg text-gray-400 ${
                  ar ? 'left-4' : 'right-4'
                }`}
              />
            </div>
          </div>
        </AnimatedSection>

        {/* Category pills */}
        <AnimatedSection animation="slideUp" delay={160}>
          <div className="-mx-6 mb-10 flex snap-x gap-2 overflow-x-auto px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
            {filters.map((f) => {
              const isActive = active === f.key;
              return (
                <button
                  key={f.key}
                  onClick={() => setActive(f.key)}
                  className={`inline-flex shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'border-transparent text-white shadow-lg'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800'
                  }`}
                  style={isActive ? { backgroundColor: f.accent } : undefined}
                  aria-pressed={isActive}
                >
                  {f.label}
                  <span
                    dir="ltr"
                    className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                      isActive ? 'bg-white/25 text-white' : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
                    }`}
                  >
                    {counts[f.key] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, index) => {
            const meta = categoryMap[p.category];
            return (
              <AnimatedSection key={p.id} animation="scaleUp" delay={Math.min(index, 8) * 40}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900">
                  <button
                    onClick={() => setSelected(p)}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-gray-100 dark:bg-gray-800"
                    aria-label={`${ar ? 'تفاصيل' : 'Details'}: ${p.title[lang]}`}
                  >
                    <img
                      src={coverUrl(p.cover)}
                      alt={p.title[lang]}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                    />
                    <span
                      className="absolute top-3 inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold text-gray-900 shadow-sm"
                      style={{ backgroundColor: meta.accent, [ar ? 'right' : 'left']: '0.75rem' } as React.CSSProperties}
                    >
                      {ar ? meta.ar : meta.en}
                    </span>
                    {p.demo && (
                      <span className="absolute top-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm" style={{ [ar ? 'left' : 'right']: '0.75rem' } as React.CSSProperties}>
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {ar ? 'مباشر' : 'LIVE'}
                      </span>
                    )}
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <h3
                      className="text-lg font-bold leading-snug text-gray-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400"
                      style={{ fontFamily: ar ? undefined : 'inherit' }}
                    >
                      {p.title[lang]}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      {p.description[lang]}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5" dir="ltr">
                      {p.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-gray-100 px-2 py-1 text-[11px] font-semibold text-gray-600 dark:bg-gray-800 dark:text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                      {p.tags.length > 3 && (
                        <span className="rounded-md bg-gray-50 px-2 py-1 text-[11px] font-semibold text-gray-400 dark:bg-gray-800/60 dark:text-gray-500">
                          +{p.tags.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-gray-100 pt-4 dark:border-gray-800">
                      <span className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-500" dir="ltr">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: meta.accent }} />
                        {p.lang || 'Code'} · {formatDate(p.updated, lang)}
                      </span>
                      <span className="flex items-center gap-1">
                        {p.demo && (
                          <a
                            href={p.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/30 dark:hover:text-blue-400"
                            aria-label={ar ? 'معاينة مباشرة' : 'Open live demo'}
                            title={ar ? 'معاينة مباشرة' : 'Live demo'}
                          >
                            <FiExternalLink />
                          </a>
                        )}
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-gray-800 dark:hover:text-white"
                          aria-label={ar ? 'الكود على GitHub' : 'Code on GitHub'}
                          title={ar ? 'الكود على GitHub' : 'Source on GitHub'}
                        >
                          <FiGithub />
                        </a>
                      </span>
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-gray-500 dark:text-gray-400">
              {ar ? 'لا يوجد مشروع بهذا الاسم. جرّب كلمة أخرى.' : 'No project matches that. Try another word.'}
            </p>
            <button
              onClick={() => {
                setQuery('');
                setActive('all');
              }}
              className="mt-4 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              {ar ? 'عرض كل المشاريع' : 'Show all projects'}
            </button>
          </div>
        )}

        {/* Load more */}
        {remaining > 0 && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setLimit((n) => n + PAGE)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:brightness-110"
            >
              <FiChevronDown />
              {ar ? `عرض ${Math.min(remaining, PAGE)} مشروعاً إضافياً` : `Show ${Math.min(remaining, PAGE)} more`}
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] tabular-nums" dir="ltr">
                {visible.length}/{filtered.length}
              </span>
            </button>
          </div>
        )}

        {remaining === 0 && filtered.length > PAGE && (
          <p className="mt-10 text-center text-sm text-gray-500 dark:text-gray-500">
            {ar ? `اطّلعت على كل المشاريع (${filtered.length})` : `You have seen all ${filtered.length} projects`}
          </p>
        )}
      </div>

      {/* Detail modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title[lang]}
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl dark:bg-gray-900 sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 z-10 rounded-full bg-black/50 p-2 text-white backdrop-blur transition-colors hover:bg-black/70 ltr:right-4 rtl:left-4"
              aria-label={ar ? 'إغلاق' : 'Close'}
            >
              <FiX size={20} />
            </button>

            {selected.shot ? (
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                <img
                  src={coverUrl(selected.cover)}
                  alt={selected.title[lang]}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
                <span
                  className="absolute bottom-4 inline-flex items-center rounded-full px-3 py-1 text-xs font-bold text-gray-900"
                  style={{
                    backgroundColor: categoryMap[selected.category].accent,
                    [ar ? 'right' : 'left']: '1rem',
                  } as React.CSSProperties}
                >
                  {ar ? categoryMap[selected.category].ar : categoryMap[selected.category].en}
                </span>
              </div>
            ) : (
              <div
                className="h-2 w-full"
                style={{ backgroundColor: categoryMap[selected.category].accent }}
              />
            )}

            <div className="p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{selected.title[lang]}</h3>
              <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-300">{selected.description[lang]}</p>

              <div className="mt-5 flex flex-wrap gap-2" dir="ltr">
                {selected.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:bg-blue-900/25 dark:text-blue-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4 text-sm dark:border-gray-800 dark:bg-gray-950/60 sm:grid-cols-3">
                <div>
                  <dt className="text-xs font-medium text-gray-500 dark:text-gray-500">{ar ? 'اللغة' : 'Language'}</dt>
                  <dd className="mt-1 font-semibold text-gray-900 dark:text-white" dir="ltr">
                    {selected.lang || '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-gray-500 dark:text-gray-500">{ar ? 'آخر تحديث' : 'Last update'}</dt>
                  <dd className="mt-1 font-semibold text-gray-900 dark:text-white">{formatDate(selected.updated, lang)}</dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-xs font-medium text-gray-500 dark:text-gray-500">{ar ? 'المستودع' : 'Repository'}</dt>
                  <dd className="mt-1 truncate font-semibold text-gray-900 dark:text-white" dir="ltr">
                    {selected.repo}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                {selected.demo && (
                  <a
                    href={selected.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
                  >
                    <FiArrowUpRight />
                    {ar ? 'افتح النسخة الشغالة' : 'Open the live version'}
                  </a>
                )}
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
                >
                  <FiCode />
                  {ar ? 'الكود على GitHub' : 'Code on GitHub'}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

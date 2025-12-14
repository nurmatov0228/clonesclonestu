import React, { useEffect, useMemo, useState } from "react";
import ArticleService from "../../../services/ArticleService";
import { Article } from "../../../libs/types/article";
import { serverApi } from "../../../libs/types/config";
import { useTranslation } from "react-i18next";

// ================== Types ==================
type ArticleItem = {
  id: string;
  date: string;
  title: string;
  description: string;
  image: string;
  href: string;
};

// ================== Helpers ==================
const FallbackImg =
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop";

const formatDate = (iso?: string) =>
  iso
    ? new Intl.DateTimeFormat(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(new Date(iso))
    : "";

const stripHtml = (html?: string) =>
  (html || "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/(p|div|li|h\d)>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const excerptWords = (txt: string, maxWords = 50) => {
  const words = txt.trim().split(/\s+/);
  return words.length <= maxWords ? txt : words.slice(0, maxWords).join(" ") + "…";
};

const resolveImage = (img?: string) => {
  if (!img) return FallbackImg;
  if (/^https?:\/\//i.test(img)) return img;
  return `${serverApi}/${img}`;
};

// ================== Card ==================
const ArticleCard = ({ item, readMoreText }: { item: ArticleItem; readMoreText: string }) => (
  <article
    id="blog"
    className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-t-[26px] bg-transparent transition-transform duration-200 ease-out hover:-translate-y-1 "
  >
    <img
      src={resolveImage(item.image)}
      alt={item.title}
      loading="lazy"
      onError={(e) => ((e.target as HTMLImageElement).src = FallbackImg)}
      className="h-[260px] w-full rounded-t-[26px] object-cover max-[900px]:h-[240px] max-[600px]:h-[210px]"
    />

    <div className="flex flex-1 flex-col px-[6px] pb-[6px] pt-4">
      <span className="mb-2.5 text-sm text-slate-500">{item.date}</span>

      <h3 className="mb-2 text-[clamp(18px,2.2vw,22px)] font-bold leading-[1.35] text-slate-900 line-clamp-2">
        {item.title}
      </h3>

      <p className="mt-0.5 mb-auto max-w-[90%] text-[15px] leading-[1.55] text-slate-600 line-clamp-3 max-[600px]:max-w-full">
        {item.description}
      </p>

      <a
        href={item.href}
        className="mt-3 inline-flex items-center gap-2 font-bold text-slate-900 transition-colors duration-200 hover:text-[#ff7f50]"
      >
        {readMoreText}
        <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
      </a>
    </div>
  </article>
);

// ================== Page ==================
const Articles: React.FC = () => {
  const [items, setItems] = useState<ArticleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const { t } = useTranslation();

  const readMoreText = t("common.readMore", "Read more");
  const svc = useMemo(() => new ArticleService(), []);

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        setLoading(true);
        setErr(null);

        const res: Article[] = await svc.getArticles();

        const mapped: ArticleItem[] = (res || []).map((a: any) => {
          const id = a._id ?? a.id ?? "";
          const title = a.articleTitle ?? a.title ?? "Untitled article";
          const html = a.articleContent ?? a.content ?? "";
          const created = a.createdAt ?? a.updatedAt ?? a.date;
          const image = a.articleImage ?? a.image ?? a.cover ?? FallbackImg;

          return {
            id,
            title,
            date: formatDate(created),
            description: excerptWords(stripHtml(html), 50),
            image,
            href: `/articles/${id}`,
          };
        });

        if (alive) setItems(mapped);
      } catch (e: any) {
        if (alive) setErr(e?.message || "Failed to load articles");
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, [svc]);

  return (
    <section className="bg-[#fff7f0] py-[48px] pb-[60px] max-[600px]:py-[36px] max-[600px]:pb-[48px] mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-8">
      <div className="mx-auto max-w-[1400px] px-4">
        <h2 className="text-[clamp(28px,4vw,48px)] font-extrabold tracking-[0.2px] text-[#ff7f50]">
          {t("articles.title")}
        </h2>
        <p className="mt-2 text-base text-slate-500">{t("articles.description")}</p>

        {err && (
          <div className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-600">{err}</div>
        )}

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-[420px] animate-pulse rounded-t-[26px] bg-slate-100" />
              ))
            : items.length > 0
            ? items.map((item) => (
                <ArticleCard key={item.id} item={item} readMoreText={readMoreText} />
              ))
            : !err && (
                <p className="col-span-full mt-4 text-center text-slate-500">No articles yet.</p>
              )}
        </div>
      </div>
    </section>
  );
};

export default Articles;

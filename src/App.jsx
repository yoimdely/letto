import React, { useEffect, useState, useCallback } from "react";
import {
  Home, MapPin, Menu, X,
  Waves, Building2, Bath, ParkingSquare, Ruler,
  FileText, CircuitBoard, ShieldCheck, Hammer,
  School, HeartHandshake, Store, Bike, Baby, Trees,
  Dumbbell, FileSignature, Handshake, KeyRound, Banknote, ArrowUp, Landmark, Sun
} from "lucide-react";
import { motion } from "framer-motion";

/* ================= SEO + ФОНТЫ ================= */
function injectSEO() {
  if (typeof document === "undefined") return;

  document.title = "Апарт-комплекс LETTO — Утёс (Алушта), 135 м до моря";

  const meta = [
    { name: "description", content: "LETTO в посёлке Утёс, Алушта: апартаменты у моря — три башни, открытые бассейны, SPA, ресторан, террасы на крыше, паркинги. Срок готовности: IV кв. 2027. 214-ФЗ, эскроу." },
    { property: "og:title", content: "LETTO — апарт-комплекс у моря в Алуште (Утёс)" },
    { property: "og:description", content: "135 м до моря, 413 апартаментов, панорамные виды, собственная инфраструктура: бассейны, SPA, ресторан, бизнес-зал, детские и спорт-зоны." },
    { property: "og:type", content: "website" },
    { property: "og:image", content: "/og-image-letto.jpg" },
    { property: "og:url", content: typeof location !== "undefined" ? location.href : "https://example.com/" }
  ];

  meta.forEach((m) => {
    const key = m.name ? "name" : "property";
    let el = document.querySelector(`meta[${key}="${m.name || m.property}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(key, m.name || m.property);
      document.head.appendChild(el);
    }
    el.setAttribute("content", m.content);
  });

  // canonical
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = typeof location !== "undefined" ? location.href : "https://example.com/";

  // preload hero
  let pl = document.querySelector('link[rel="preload"][as="image"]');
  if (!pl) {
    pl = document.createElement("link");
    pl.rel = "preload";
    pl.as = "image";
    pl.href = "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1600&auto=format&fit=crop"; // морской пейзаж (замените на визуализацию)
    document.head.appendChild(pl);
  }
}

function injectFonts() {
  if (typeof document === "undefined") return;
  const links = [
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
    { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;700&family=Prata&display=swap" }
  ];
  links.forEach(cfg => {
    const l = document.createElement("link");
    Object.entries(cfg).forEach(([k, v]) => v !== undefined && l.setAttribute(k, v as string));
    document.head.appendChild(l);
  });
}

/* ================= ВСПОМОГАТЕЛЬНЫЕ UI ================= */
function Stat({ value, label, sub, icon }) {
  return (
    <div className="p-5 rounded-2xl border h-full relative overflow-hidden"
      style={{ borderColor: "#E0E7FF", backgroundColor: "#FFFFFF", color: "#0F172A" }}>
      <div className="absolute -top-8 -right-8 opacity-10 pointer-events-none">
        <div className="w-28 h-28 rounded-full" style={{ background: "radial-gradient(closest-side, #2563EB 30%, transparent 70%)" }} />
      </div>
      <div className="text-sm mb-2 flex items-center gap-2">{icon}{label}</div>
      <div className="text-xl font-semibold">{value}</div>
      {sub && <div className="text-xs mt-1" style={{ color: "#334155" }}>{sub}</div>}
    </div>
  );
}

function IconWrap({ children }) {
  return (
    <div
      className="w-10 h-10 rounded-xl grid place-items-center border shadow-sm"
      style={{ borderColor: "#E0E7FF", backgroundColor: "#F8FAFF", color: "#0F172A" }}
    >
      {children}
    </div>
  );
}

function FireIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2s4 4 0 8c3 0 6 2 6 6a6 6 0 0 1-12 0c0-2.5 1.5-4.5 3.5-5.5C9 8 10 5 12 2z" />
    </svg>
  );
}

/* ================= ПРИЛОЖЕНИЕ ================= */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [showUp, setShowUp] = useState(false);

  useEffect(() => {
    injectFonts();
    injectSEO();
    // убираем горизонтальный скролл
    document.documentElement.style.overflowX = "hidden";
    document.body.style.overflowX = "hidden";

    const onScroll = () => setShowUp(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onSubmit = useCallback(async (e) => {
    e.preventDefault();
    try {
      setSending(true);
      const form = e.currentTarget;
      const data = new FormData(form);
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data
      });
      if (!res.ok) throw new Error("Network error");
      setSent(true);
      form.reset();
    } catch (err) {
      console.error(err);
      alert("Не удалось отправить форму. Попробуйте ещё раз или напишите в WhatsApp.");
    } finally {
      setSending(false);
    }
  }, []);

  return (
    <div className="min-h-screen relative"
      style={{ backgroundColor: "#F8FAFF", color: "#0F172A", fontFamily: "Montserrat, sans-serif" }}>

      {/* ДЕКОР: мягкая волна */}
      <div className="pointer-events-none select-none absolute inset-0 -z-10">
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #EEF2FF 0%, #F8FAFF 45%, #F8FAFF 100%)" }} />
        <motion.svg
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute top-0 left-1/2 -translate-x-1/2"
          width="1200" height="240" viewBox="0 0 1200 240" fill="none">
          <path d="M0,120 C200,180 300,40 500,80 C700,120 800,200 1200,120 L1200,0 L0,0 Z"
            fill="#DBEAFE" opacity="0.8" />
          <path d="M0,160 C200,220 300,80 520,120 C740,160 820,220 1200,160 L1200,0 L0,0 Z"
            fill="#E0E7FF" opacity="0.8" />
        </motion.svg>
      </div>

      {/* NAVIGATION */}
      <header className="sticky top-0 z-30 border-b backdrop-blur"
        style={{ backgroundColor: "rgba(248,250,255,0.9)", borderColor: "#E0E7FF" }}>
        <div className="max-w-6xl mx-auto px-5 py-3 flex items-center gap-4">
          {/* Лого и название */}
          <a href="#" className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-2xl grid place-items-center font-semibold shadow"
              style={{ backgroundColor: "#0F172A", color: "#DBEAFE" }}>L</div>
            <div className="leading-tight">
              <div className="font-extrabold flex items-center gap-2"
                style={{ fontFamily: "Prata, serif", fontSize: 18 }}>
                <Home size={18} /> LETTO · Утёс
              </div>
              <div className="text-[11px]" style={{ color: "#475569" }}>
                <MapPin size={12} className="inline mr-1" /> Алушта, ул. Кёппена, 4А
              </div>
            </div>
          </a>

          {/* Меню для ПК (изменён порядок + новые якоря) */}
          <nav className="hidden lg:flex items-center gap-6 text-[13px] mx-auto" aria-label="Главное меню">
            {[
              ["Преимущества", "#benefits"],
              ["Планировки", "#plans"],
              ["Локация", "#location"],
              ["Инфраструктура", "#infra"],
              ["Статус", "#status"],
              ["Контакты", "#cta"]
            ].map(([t, href]) => (
              <a key={href} href={href} className="hover:text-blue-600 transition-colors"
                style={{ color: "#334155" }}>{t}</a>
            ))}
          </nav>

          {/* Кнопки для ПК */}
          <div className="ml-auto hidden sm:flex items-center gap-3">
            <a href="https://wa.me/79124530205"
              target="_blank" rel="noopener noreferrer"
              className="px-4 py-2 rounded-2xl border hover:shadow-md"
              style={{ borderColor: "#93C5FD", color: "#0F172A" }}>WhatsApp</a>
            <a href="#cta" className="px-4 py-2 rounded-2xl hover:shadow-md"
              style={{ backgroundColor: "#2563EB", color: "#F8FAFF" }}>Подбор апартаментов</a>
          </div>

          {/* Бургер для мобилки */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden ml-auto" aria-label="Меню">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Мобильное меню */}
        {menuOpen && (
          <div className="lg:hidden bg-white shadow-md">
            {[
              ["Преимущества", "#benefits"],
              ["Планировки", "#plans"],
              ["Локация", "#location"],
              ["Инфраструктура", "#infra"],
              ["Статус", "#status"],
              ["Контакты", "#cta"]
            ].map(([t, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}
                className="block px-4 py-2 text-gray-700 hover:bg-blue-50">{t}</a>
            ))}
          </div>
        )}
      </header>

      {/* HERO (добавили вид на море + фактоиды) */}
      <section className="relative overflow-hidden">
        <div className="relative max-w-6xl mx-auto px-4 pt-10 pb-16 md:pb-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}>
            <h1
              className="font-extrabold tracking-tight"
              style={{
                fontFamily: "Prata, serif",
                color: "#0F172A",
                fontSize: "clamp(28px, 5vw, 56px)",
                lineHeight: 1.1,
                maxWidth: "18ch"
              }}
            >
              LETTO — морские апартаменты в Утёсе, Алушта
            </h1>
            <p className="mt-5 text-base md:text-lg" style={{ color: "#334155", maxWidth: 640 }}>
              Три башни с панорамными видами и собственной инфраструктурой: открытые бассейны, SPA-центр,
              ресторан, бизнес-зал, детские и спортивные зоны. До моря ~135 м. Готовность — IV кв. 2027.
            </p>

            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {[
                ["~135 м до моря", <Waves size={18} key="w" />],
                ["3 башни · до 16 этажей", <Building2 size={18} key="b" />],
                ["Апартаменты 30–212 м²", <Ruler size={18} key="r" />],
                ["Паркинг: наземный + уровневый", <ParkingSquare size={18} key="p" />],
              ].map(([t, icon], i) => (
                <li key={i}
                  className="p-3 rounded-xl shadow flex items-center gap-2 border bg-white"
                  style={{ borderColor: "#E0E7FF", color: "#0F172A" }}>
                  {icon} {t}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#cta" className="px-5 py-3 rounded-2xl hover:shadow-md"
                style={{ backgroundColor: "#2563EB", color: "#F8FAFF" }}>Получить подборку</a>
              <a href="https://wa.me/79124530205" target="_blank" rel="noopener noreferrer"
                className="px-5 py-3 rounded-2xl border hover:shadow-md"
                style={{ borderColor: "#93C5FD", color: "#0F172A" }}>Связаться в WhatsApp</a>
            </div>
          </motion.div>

          {/* КАРТИНКА */}
          <motion.div
            className="rounded-3xl overflow-hidden shadow-lg border relative"
            style={{ height: 520, borderColor: "#E0E7FF" }}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute -top-1 left-0 right-0 h-10 pointer-events-none"
              style={{ background: "linear-gradient(180deg, rgba(219,234,254,0.7), transparent)" }} />
            <img
              src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1600&auto=format&fit=crop"
              alt="Панорамный вид на море"
              className="w-full h-full object-cover"
              loading="eager"
              fetchpriority="high"
              width={1600}
              height={1040}
            />
          </motion.div>
        </div>
      </section>

      {/* КЛЮЧЕВЫЕ ЧИСЛА (замена KPI) */}
      <section id="benefits" className="py-10">
        <div className="max-w-6xl mx-auto px-4 grid sm:grid-cols-2 md:grid-cols-4 gap-5 items-stretch">
          <div className="h-full">
            <Stat value="~135 м" label="До моря" icon={<Waves size={18} />} />
          </div>
          <div className="h-full">
            <Stat value="до 16" label="Этажей" sub="3 башни: Июнь · Июль · Август" icon={<Building2 size={18} />} />
          </div>
          <div className="h-full">
            <Stat value="30–212 м²" label="Метражи" icon={<Ruler size={18} />} />
          </div>
          <div className="h-full">
            <Stat value="SPA, бассейны" label="Инфраструктура" sub="Ресторан, бизнес-зал, террасы" icon={<Store size={18} />} />
          </div>
        </div>
      </section>

      {/* БЛОК О ПРОЕКТЕ (переписано) */}
      <section id="about" className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <h2 className="text-2xl md:text-3xl font-bold" style={{ fontFamily: 'Prata, serif' }}>О комплексе</h2>
            <p className="mt-4" style={{ color: '#334155' }}>
              LETTO — курортный апарт-комплекс на берегу Чёрного моря в посёлке Утёс под Алуштой. Проект состоит из трёх башен
              с панорамными видами и продуманной инфраструктурой для отдыха и инвестиций: от открытых бассейнов и SPA до
              террас на крыше и ресторанной зоны. Продажи ведутся по 214‑ФЗ с расчётами через эскроу‑счета.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {[
                { h: 'Сроки', t: 'Готовность заявлена на IV квартал 2027 года (поэтапный ввод).', icon: <FileText size={18} /> },
                { h: 'Конструктив', t: 'Монолит‑кирпич, современная инженерия и панорамное остекление.', icon: <CircuitBoard size={18} /> },
                { h: 'Правовой статус', t: 'ДДУ по 214‑ФЗ, расчёты через эскроу‑счета.', icon: <ShieldCheck size={18} /> },
                { h: 'Инфраструктура', t: 'Открытые бассейны (взрослый и детский), SPA, ресторан, бизнес‑зона, детские и спорт‑пространства.', icon: <Hammer size={18} /> },
              ].map((c, i) => (
                <div key={i} className="p-5 rounded-2xl border flex items-start gap-3"
                  style={{ borderColor: '#E0E7FF', backgroundColor: '#FFFFFF' }}>
                  <IconWrap>{c.icon}</IconWrap>
                  <div>
                    <div className="font-semibold" style={{ color: '#0F172A' }}>{c.h}</div>
                    <div className="text-sm mt-1" style={{ color: '#334155' }}>{c.t}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <aside className="p-6 rounded-2xl border"
            style={{ backgroundColor: '#DBEAFE', borderColor: '#E0E7FF' }}>
            <div className="font-semibold flex items-center gap-2" style={{ color: '#0F172A' }}>
              <Landmark size={18} /> Факты о LETTO
            </div>
            <ul className="mt-3 space-y-2 text-sm" style={{ color: '#334155' }}>
              <li><Waves size={14} className="inline mr-2" /> 135 м до моря (по данным девелопера)</li>
              <li><MapPin size={14} className="inline mr-2" /> Утёс, ул. Кёппена, 4А</li>
              <li><Building2 size={14} className="inline mr-2" /> 3 башни до 16 этажей</li>
              <li><ParkingSquare size={14} className="inline mr-2" /> Паркинг наземный и многоуровневый</li>
            </ul>
            <a href="#cta" className="mt-5 inline-block w-full text-center px-4 py-2 rounded-xl hover:shadow-md"
              style={{ backgroundColor: '#2563EB', color: '#F8FAFF' }}>Запросить подборку</a>
          </aside>
        </div>
      </section>

      {/* ГАЛЕРЕЯ (фото‑заглушки, заменить на рендеры LETTO) */}
      <section id="gallery" className="py-14 md:py-20" style={{ backgroundColor: '#EEF2FF' }}>
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2"
            style={{ fontFamily: 'Prata, serif' }}><Building2 size={22} /> Галерея</h2>
          <p className="mt-2 text-sm" style={{ color: "#64748B" }}>Иллюстративные изображения — подмените на визуализации проекта и фото прогресса строительства.</p>
          <div className="mt-6 grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
            {[
              "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1491555103944-7c647fd857e6?q=80&w=1600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1516900406350-5c2fe5eb2f2b?q=80&w=1600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1493247035880-efdf53f02bd8?q=80&w=1600&auto=format&fit=crop"
            ].map((src, i) => (
              <div key={i} className="aspect-[4/3] rounded-2xl overflow-hidden shadow border group"
                style={{ borderColor: '#E0E7FF' }}>
                <img src={src} alt="LETTO галерея"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform"
                  loading="lazy" width={1600} height={1200} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ЛОКАЦИЯ */}
      <section id="location" className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2"
              style={{ fontFamily: 'Prata, serif' }}><MapPin size={22} /> Локация: Утёс, Алушта</h2>
            <p className="mt-4" style={{ color: '#334155' }}>
              Комплекс расположен рядом с набережной и пляжами посёлка Утёс, неподалёку от дворца княгини Гагариной. 
              Тихий курортный район в окружении гор и моря — комфорт для жизни и высокий потенциал для аренды.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {[{ t: "Прогулочные зоны и набережная", icon: <Bike size={16} /> }, { t: "Курортная инфраструктура поблизости", icon: <Store size={16} /> }, { t: "Медицинские и бытовые сервисы в радиусе поездки", icon: <HeartHandshake size={16} /> }, { t: "Видовые маршруты и велодорожки", icon: <Sun size={16} /> }].map((i, idx) => (
                <li key={idx} className="p-3 rounded-xl border flex items-center gap-2"
                  style={{ borderColor: '#E0E7FF', backgroundColor: '#FFFFFF', color: '#0F172A' }}>
                  {i.icon} {i.t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl overflow-hidden shadow border" style={{ borderColor: '#E0E7FF' }}>
            <iframe title="map" src="https://yandex.ru/map-widget/v1/?ll=34.3728%2C44.6103&z=15" className="w-full h-[360px]" loading="lazy" />
          </div>
        </div>
      </section>

      {/* ИНФРАСТРУКТУРА КОМПЛЕКСА */}
      <section id="infra" className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2"
            style={{ fontFamily: 'Prata, serif' }}><Store size={22} /> Внутренняя инфраструктура</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {[
              { t: "Отдых и здоровье", points: [[Waves, "Два открытых бассейна: взрослый и детский"], [Dumbbell, "SPA‑центр с бассейном"], [Sun, "Террасы на 14 этаже общего пользования"]] },
              { t: "Для семей", points: [[Baby, "Детская игровая комната и площадка"], [School, "Места для спокойного досуга"], [Trees, "Озеленённые дворы без машин"]] },
              { t: "Сервис", points: [[Store, "Ресторан и зоны отдыха"], [Handshake, "Ресепшен и холлы в каждой башне"], [ParkingSquare, "Паркинг наземный и многоуровневый"]] }
            ].map((b, i) => (
              <div key={i} className="p-6 rounded-2xl border"
                style={{ backgroundColor: '#FFFFFF', borderColor: '#E0E7FF' }}>
                <div className="font-semibold" style={{ color: '#0F172A' }}>{b.t}</div>
                <ul className="mt-3 space-y-2 text-sm" style={{ color: '#334155' }}>
                  {b.points.map(([Ic, txt], j) => (
                    <li key={j} className="flex gap-3 items-start"><Ic size={16} /> {txt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ТЕХНИКА И ПРЕИМУЩЕСТВА */}
      <section id="tech" className="py-14 md:py-20" style={{ backgroundColor: '#EEF2FF' }}>
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2"
              style={{ fontFamily: 'Prata, serif' }}><CircuitBoard size={22} /> Конструктив и инженерия</h2>
            <ul className="mt-4 space-y-2" style={{ color: '#334155' }}>
              {[
                { t: 'Монолит‑кирпич, энергоэффективные решения', icon: <Building2 size={16} /> },
                { t: 'Панорамное остекление, повышенная шумо‑ и теплоизоляция', icon: <Home size={16} /> },
                { t: 'Системы безопасности и контроля доступа', icon: <FireIcon /> },
                { t: 'Бесшумные лифты, инженерные узлы по корпусам', icon: <CircuitBoard size={16} /> },
                { t: 'Варианты отделки: без отделки / предчистовая / чистовая', icon: <Bath size={16} /> },
              ].map((i, idx) => (
                <li key={idx} className="flex gap-3 items-start"><span className="mt-0.5">{i.icon}</span> {i.t}</li>
              ))}
            </ul>
          </div>
          <div className="p-6 rounded-2xl border shadow"
            style={{ backgroundColor: '#FFFFFF', borderColor: '#E0E7FF' }}>
            <div className="font-semibold flex items-center gap-2" style={{ color: '#0F172A' }}>
              <ShieldCheck size={18} /> Что получает владелец
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mt-3 text-sm" style={{ color: '#334155' }}>
              {["Локация у моря", "Инфраструктура уровня курорта", "Видовые планировки", "Потенциал аренды"].map((t, i) => (
                <div key={i} className="p-4 rounded-xl border"
                  style={{ backgroundColor: '#F8FAFF', borderColor: '#E0E7FF' }}>{t}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ПЛАНИРОВКИ */}
      <section id="plans" className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2"
            style={{ fontFamily: 'Prata, serif' }}><Ruler size={22} /> Планировочные решения</h2>
          <p className="mt-3" style={{ color: '#334155' }}>
            Студии и апартаменты с террасами, а также видовые пентхаусы на верхних этажах. Диапазон площадей — примерно от 30 до 212 м².
            Актуальный прайс и PDF‑подборка планировок — по запросу.
          </p>
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            {[
              { t: "Студии", d: "Компактные метражи, эргономика и виды", icon: <Home size={18} /> },
              { t: "Апартаменты", d: "Опции с угловыми террасами и просторными гостиными", icon: <Home size={18} /> },
              { t: "Пентхаусы", d: "Двухуровневые решения, расширенные террасы", icon: <Home size={18} /> },
            ].map((c, i) => (
              <div key={i} className="p-5 rounded-2xl border flex items-start gap-3"
                style={{ backgroundColor: '#FFFFFF', borderColor: '#E0E7FF' }}>
                <IconWrap>{c.icon}</IconWrap>
                <div>
                  <div className="font-semibold" style={{ color: '#0F172A' }}>{c.t}</div>
                  <div className="text-sm mt-1" style={{ color: '#334155' }}>{c.d}</div>
                  <a href="#cta" className="mt-3 inline-block text-sm hover:underline"
                    style={{ color: '#2563EB' }}>Запросить PDF‑подборку планировок</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ХОД СТРОИТЕЛЬСТВА / СТАТУС */}
      <section id="status" className="py-14 md:py-20" style={{ backgroundColor: '#EEF2FF' }}>
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2"
            style={{ fontFamily: 'Prata, serif' }}><FileText size={22} /> Статус проекта</h2>
        </div>
        <div className="max-w-6xl mx-auto px-4 mt-6 grid md:grid-cols-4 gap-4">
          {[
            { t: "Срок готовности", d: "IV квартал 2027 года", icon: <CalendarIcon /> },
            { t: "Формат сделки", d: "ДДУ по 214‑ФЗ, расчёты на эскроу", icon: <ShieldCheck size={18} /> },
            { t: "Класс", d: "Бизнес/премиум", icon: <StarIcon /> },
            { t: "Парковка", d: "Наземная и многоуровневая", icon: <ParkingSquare size={18} /> },
          ].map((s, i) => (
            <div key={i} className="p-5 rounded-2xl border flex items-start gap-3"
              style={{ backgroundColor: '#FFFFFF', borderColor: '#E0E7FF' }}>
              <IconWrap>{s.icon}</IconWrap>
              <div>
                <div className="text-lg font-semibold" style={{ color: '#0F172A' }}>{s.t}</div>
                <div className="text-sm mt-1" style={{ color: '#334155' }}>{s.d}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Видео о комплексе (замена ссылки при необходимости) */}
        <div className="max-w-6xl mx-auto px-4 mt-10 grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border"
            style={{ backgroundColor: '#F8FAFF', borderColor: '#E0E7FF' }}>
            <div className="font-semibold flex items-center gap-2" style={{ color: '#0F172A' }}>
              <Banknote size={18} /> Ипотека и спецпредложения
            </div>
            <p className="text-sm mt-3" style={{ color: '#334155' }}>
              Предложим актуальные ставки от банков‑партнёров и проверим акции по апартаментам и паркингам — сообщим детали в подборке.
            </p>
          </div>
          <div className="p-6 rounded-2xl border shadow"
            style={{ backgroundColor: '#FFFFFF', borderColor: '#E0E7FF' }}>
            <div className="font-semibold flex items-center gap-2" style={{ color: '#0F172A' }}>
              <Home size={18} /> Видео о локации
            </div>
            <div className="mt-3 aspect-video rounded-xl overflow-hidden border"
              style={{ borderColor: '#E0E7FF' }}>
              <iframe title="video" src="https://www.youtube.com/embed/KSQ4PWi8dAc"
                className="w-full h-full" loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ (переписано) */}
      <section id="faq" className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold" style={{ fontFamily: 'Prata, serif' }}>Вопросы и ответы</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {[
              { q: "Где находится LETTO?", a: "В посёлке Утёс (Алушта), ул. Кёппена, 4А — рядом с набережной и пляжем." },
              { q: "Какая этажность и корпуса?", a: "Три башни высотой до 16 этажей." },
              { q: "По какому закону продаются апартаменты?", a: "Заключение ДДУ по 214‑ФЗ с расчётами на эскроу‑счетах." },
              { q: "Какая инфраструктура на территории?", a: "Открытые бассейны, SPA‑центр, ресторан, бизнес‑зона, детские и спорт‑пространства, террасы на крыше." },
              { q: "Срок готовности?", a: "Заявлен IV квартал 2027 года." },
              { q: "Есть ли паркинги?", a: "Да, предусмотрены наземные и многоуровневые парковки." }
            ].map((i, idx) => (
              <details key={idx} className="p-5 rounded-2xl border bg-white" style={{ borderColor: '#E0E7FF' }}>
                <summary className="font-semibold cursor-pointer" style={{ color: '#0F172A' }}>{i.q}</summary>
                <p className="mt-2 text-sm" style={{ color: '#334155' }}>{i.a}</p>
              </details>
            ))}
          </div>
        </div>
        {/* FAQPage Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "Где находится LETTO?", "acceptedAnswer": { "@type": "Answer", "text": "В посёлке Утёс (Алушта), ул. Кёппена, 4А — рядом с набережной и пляжем." } },
                { "@type": "Question", "name": "Какая этажность и корпуса?", "acceptedAnswer": { "@type": "Answer", "text": "Три башни высотой до 16 этажей." } },
                { "@type": "Question", "name": "По какому закону продаются апартаменты?", "acceptedAnswer": { "@type": "Answer", "text": "ДДУ по 214‑ФЗ, расчёты на эскроу‑счетах." } },
                { "@type": "Question", "name": "Какая инфраструктура на территории?", "acceptedAnswer": { "@type": "Answer", "text": "Бассейны, SPA, ресторан, бизнес‑зона, детские и спорт‑пространства, террасы на крыше." } },
                { "@type": "Question", "name": "Срок готовности?", "acceptedAnswer": { "@type": "Answer", "text": "IV квартал 2027 года." } },
                { "@type": "Question", "name": "Есть ли паркинги?", "acceptedAnswer": { "@type": "Answer", "text": "Наземная и многоуровневая парковка." } }
              ]
            })
          }}
        />
      </section>

      {/* CTA + ФОРМА */}
      <section id="cta" className="py-20">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-start">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2"
              style={{ fontFamily: 'Prata, serif' }}><Handshake size={22} /> Запросить подборку апартаментов</h2>
            <p style={{ color: '#334155' }}>
              Пришлём PDF с доступными планировками, этажами, видами и актуальными условиями по ипотеке/акциям. Расскажем про башни,
              террасы и паркинги, поможем выбрать формат под проживание или аренду.
            </p>
            <a href="https://wa.me/79124530205" target="_blank" rel="noopener noreferrer"
              className="inline-block px-5 py-3 rounded-2xl border hover:shadow-md"
              style={{ borderColor: '#93C5FD', color: '#0F172A' }}>Связаться в WhatsApp</a>
          </div>
          <div className="p-6 rounded-2xl border shadow"
            style={{ backgroundColor: '#FFFFFF', borderColor: '#E0E7FF' }}>
            {sent ? (
              <div className="text-center">
                <div className="text-xl font-semibold" style={{ color: '#0F172A' }}>Спасибо! Заявка отправлена.</div>
                <p className="mt-2" style={{ color: '#334155' }}>Мы свяжемся с вами в ближайшее время.</p>
              </div>
            ) : (
              <>
                <div className="text-xl font-semibold" style={{ color: '#0F172A' }}>Получить подборку</div>
                <p className="text-sm mt-1" style={{ color: '#334155' }}>
                  Оставьте контакты — пришлём актуальные планировки, цены и спецпредложения по LETTO.
                </p>
                <form onSubmit={onSubmit} className="mt-4 space-y-3">
                  <input type="hidden" name="access_key" value="af90736e-9a82-429d-9943-30b5852e908a" />
                  <input className="w-full px-4 py-3 rounded-xl border" style={{ borderColor: '#E0E7FF' }}
                    name="name" placeholder="Ваше имя" required />
                  <input className="w-full px-4 py-3 rounded-xl border" style={{ borderColor: '#E0E7FF' }}
                    name="phone" placeholder="Телефон" required />
                  <input className="w-full px-4 py-3 rounded-xl border" style={{ borderColor: '#E0E7FF' }}
                    name="email" placeholder="Email (по желанию)" />
                  <textarea className="w-full px-4 py-3 rounded-xl border" style={{ borderColor: '#E0E7FF' }}
                    name="message" placeholder="Комментарий" rows={3} />
                  <button type="submit" disabled={sending}
                    className="w-full px-4 py-3 rounded-xl hover:shadow-md disabled:opacity-70"
                    style={{ backgroundColor: '#2563EB', color: '#F8FAFF' }}>
                    {sending ? "Отправляем..." : "Отправить"}
                  </button>
                </form>
                <a href="/policy.html" className="block text-xs mt-3 underline" style={{ color: '#64748B' }}>
                  Политика конфиденциальности
                </a>
                <a href="/consent.html" className="block text-xs underline" style={{ color: '#64748B' }}>
                  Согласие на обработку ПДн
                </a>
              </>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t" style={{ borderColor: '#E0E7FF' }}>
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6 text-sm" style={{ color: '#334155' }}>
          <div className="md:col-span-2">
            <div className="font-semibold flex items-center gap-2" style={{ color: '#0F172A' }}>
              <Home size={16} /> LETTO · Апарт-комплекс
            </div>
            <p className="mt-2">Республика Крым, Алушта, посёлок Утёс, ул. Кёппена, 4А</p>
            <p className="mt-1">ДДУ по 214‑ФЗ, расчёты через эскроу‑счета.</p>
          </div>
          <div className="md:text-right">
            <a href="/policy.html" className="underline">Политика конфиденциальности</a>
            <span className="mx-2">•</span>
            <a href="/consent.html" className="underline">Согласие на обработку ПДн</a>
          </div>
        </div>
      </footer>

      {/* JSON-LD Organization + Place */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Residence",
            "name": "LETTO",
            "url": typeof location !== "undefined" ? location.href : "https://example.com/",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "ул. Кёппена, 4А",
              "addressLocality": "Алушта",
              "addressRegion": "Республика Крым",
              "addressCountry": "RU"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 44.6103,
              "longitude": 34.3728
            }
          })
        }}
      />

      {/* Scroll to top */}
      {showUp && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-5 right-5 rounded-full shadow-lg"
          style={{ backgroundColor: "#2563EB", color: "#F8FAFF", padding: 12 }}
          aria-label="Наверх"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}

/* ===== Локальные иконки для статуса ===== */
function StarIcon(props){
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="12 2 15 8.5 22 9 17 13.5 18.5 20 12 16.8 5.5 20 7 13.5 2 9 9 8.5 12 2"/>
    </svg>
  );
}
function CalendarIcon(props){
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  );
}

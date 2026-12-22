import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { cvFiles } from '@/lib/cv';
import portrait from '@/assets/profile-photo.jpeg';

const layers = [
  { name: 'React', color: '#53d9ef' },
  { name: 'Node.js', color: '#9d8aff' },
  { name: 'PostgreSQL', color: '#438bff' },
];

function StackDiagram() {
  return (
    <svg viewBox="0 0 460 360" aria-hidden="true" className="w-full" style={{ direction: "ltr" }}>
      <defs>
        <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="1" fill="currentColor" opacity=".2" />
        </pattern>
        <radialGradient id="fade">
          <stop offset="35%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </radialGradient>
        <mask id="screen"><rect width="460" height="360" fill="url(#fade)" /></mask>
      </defs>
      <rect width="460" height="360" fill="url(#dots)" mask="url(#screen)" />
      {layers.map(({ name, color }, i) => (
        <g key={name} transform={`translate(165 ${94 + i * 85})`} stroke={color} className="stack-layer">
          <path d="M-127 0 v13 l127 65 127-65 V0" fill={color} fillOpacity=".35" />
          <path d="M-127 0 0-65 127 0 0 65Z" fill="hsl(var(--background))" />
          <path d="M-127 0 0-65 127 0 0 65Z" fill={color} fillOpacity=".22" />
          <g transform="matrix(1 .51 -1 .51 0 0)" fill="none" strokeWidth="2.5">
            {i === 0 && <path d="M-32-24H32V24H-32Z M-32-12H32 M-21 0H-5V13H-21Z M3 0H21 M3 10H16" />}
            {i === 1 && <path d="M-12-14-30 0-12 14 M12-14 30 0 12 14 M6-22-6 22" />}
            {i === 2 && <path d="M-24-16a24 10 0 1 0 48 0a24 10 0 1 0-48 0V16a24 10 0 0 0 48 0V-16 M-24 0a24 10 0 0 0 48 0" />}
          </g>
          <path d="M127 0h30" />
          <circle cx="157" r="3" fill={color} />
          <text x="169" y="5" stroke="none" fill="currentColor" fontFamily="monospace" fontSize="16">{name}</text>
        </g>
      )).reverse()}
    </svg>
  );
}

export default function HeroSection() {
  const { t, lang } = useLanguage();
  const cv = cvFiles[lang];
  return (
    <section id="home" className="relative z-10 mx-auto max-w-6xl px-5 md:px-8 pt-28 lg:pt-40 pb-4 lg:pb-6 grid lg:grid-cols-[1.25fr_1fr] items-center gap-8">
      <div>
        <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
          <img src={portrait} alt="" width="64" height="64" className="rounded-full ring-2 ring-primary/40" />
          {t.about.locationVal}
        </div>
        <h1 className="font-display text-[clamp(2rem,8vw,4.1rem)] font-bold tracking-tight mt-5 mb-3">
          {t.hero.name}
        </h1>
        <h2 className="text-xl md:text-2xl font-semibold text-blue-700 dark:text-blue-300">{t.hero.title}</h2>
        <p className="mt-4 text-muted-foreground max-w-lg leading-7">{t.hero.bio}</p>
        <div className="grid grid-cols-2 items-center gap-3 mt-7 sm:flex sm:flex-wrap">
          <a href="#projects" className="btn-primary col-span-2">{t.hero.cta1}<ArrowDown size={16} /></a>
          <a href={cv.href} download={cv.name} hrefLang={lang} className="btn-outline max-sm:px-1 max-sm:text-xs"><Download size={16} />{t.contact.downloadCV}</a>
          <a href="#contact" className="inline-flex justify-center items-center gap-1 text-sm font-medium hover:underline p-2">{t.hero.cta2}<ArrowUpRight size={16} /></a>
        </div>
      </div>
      <a href="#academic" className="group hidden lg:block text-center">
        <StackDiagram />
        <span className="inline-flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground">
          {t.projects.items[0].name}<ArrowDown size={15} />
        </span>
      </a>
    </section>
  );
}

import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { cvFiles } from '@/lib/cv';
import portrait from '@/assets/profile-photo.jpeg';
import reactLogo from '@/assets/react-logo.svg';
import nodejsLogo from '@/assets/nodejs-logo.svg';
import postgresqlLogo from '@/assets/postgresql-logo.svg';

const layers = [
  { name: 'React', logo: reactLogo, color: '#53d9ef' },
  { name: 'Node.js', logo: nodejsLogo, color: '#9d8aff' },
  { name: 'PostgreSQL', logo: postgresqlLogo, color: '#438bff' },
];

function StackDiagram() {
  return (
    <svg viewBox="0 -8 460 380" aria-hidden="true" className="w-full" style={{ direction: "ltr" }}>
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
      {layers.map(({ name, logo, color }, i) => (
        <g key={name} transform={`translate(165 ${72 + i * 101})`} stroke={color} className="stack-layer">
          <path d="M-127 0 v13 l127 65 127-65 V0" fill={color} fillOpacity=".35" />
          <path d="M-127 0 0-65 127 0 0 65Z" fill="hsl(var(--background))" />
          <path d="M-127 0 0-65 127 0 0 65Z" fill={color} fillOpacity=".22" />
          <image href={logo} x="-31" y="-19" width="62" height="62" />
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

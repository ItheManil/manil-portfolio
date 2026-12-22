import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { techIconMap } from '@/lib/techIcons';
import { ExternalLink, Github } from 'lucide-react';
import shotAtmosphere from '@/assets/project-atmosphere.jpg';
import shotMaclealger from '@/assets/project-maclealger.jpg';

// Screenshots of the live client sites, keyed by their URL
const projectShots: Record<string, string> = {
  'https://atmosphere-dz.com/': shotAtmosphere,
  'https://maclealger.lovable.app': shotMaclealger,
};

const easeOut: [number, number, number, number] = [0.25, 0.1, 0.25, 1];
const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } } };
const slideLeft = { hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easeOut } } };
const slideRight = { hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easeOut } } };

const TechLogo = ({ name, index }: { name: string; index: number }) => {
  const tech = techIconMap[name];
  if (!tech) return <span className="tech-pill">{name}</span>;

  const { icon, color, invert } = tech;

  return (
    <motion.div
      className="group relative flex flex-col items-center gap-1.5 w-16"
      whileHover={{ y: -4, scale: 1.1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
    >
      <motion.div
        className="w-10 h-10 rounded-lg flex items-center justify-center"
        style={{
          background: `hsl(${color} / 0.12)`,
          border: `1px solid hsl(${color} / 0.2)`,
        }}
        animate={{
          boxShadow: [
            `0 0 0px hsl(${color} / 0)`,
            `0 0 12px hsl(${color} / 0.35)`,
            `0 0 0px hsl(${color} / 0)`,
          ],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          delay: index * 0.3,
          ease: 'easeInOut',
        }}
        whileHover={{
          boxShadow: `0 0 20px hsl(${color} / 0.45)`,
        }}
      >
        <motion.img
          src={icon}
          alt={name}
          className={`w-5 h-5 object-contain ${invert ? 'dark:[filter:invert(1)_brightness(1.2)]' : ''}`}
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.2, delay: index * 0.03 }}
        />
      </motion.div>
      <span className="text-[10px] font-medium text-muted-foreground group-hover:text-foreground transition-colors">
        {name}
      </span>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const { t } = useLanguage();
  const p = t.projects;

  return (
    <section id="projects" className="scroll-mt-16 pt-10 pb-16 relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} transition={{ staggerChildren: 0.1 }}>
          <motion.h2 variants={fadeUp} className="section-heading text-center mb-8 md:mb-12">{p.title}</motion.h2>

          {/* Professional Projects — shown first, they are the strongest proof of work */}
          <motion.h3 variants={fadeUp} className="text-lg md:text-xl font-semibold text-foreground text-center mb-6">
            {p.professionalTitle}
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-6xl mx-auto mb-12">
            {p.professional.map((proj, i) => (
              <motion.div key={i} variants={i % 2 === 0 ? slideLeft : slideRight} className="glass-card-hover overflow-hidden flex flex-col">
                {projectShots[proj.siteUrl] && (
                  <a
                    href={proj.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block aspect-[16/10] overflow-hidden border-b border-border"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img
                      src={projectShots[proj.siteUrl]}
                      alt=""
                      width={960}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </a>
                )}
                <div className="p-5 md:p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="category-pill">{proj.category}</span>
                  <span className="text-xs text-muted-foreground">{proj.year}</span>
                </div>
                <h4 className="text-base md:text-lg font-semibold text-foreground mb-1.5">{proj.name}</h4>
                <p className="text-sm text-muted-foreground mb-4 flex-1 leading-relaxed">{proj.desc}</p>
                <div className="flex flex-wrap gap-2.5 md:gap-3 mb-4">
                  {proj.tech.map((tech, idx) => (
                    <TechLogo key={tech} name={tech} index={idx} />
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 mt-auto">
                  <a
                    href={proj.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {p.viewSite}
                  </a>
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background text-foreground text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    {p.viewCode}
                  </a>
                </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Academic Projects */}
          <motion.h3 variants={fadeUp} id="academic" className="scroll-mt-24 text-lg md:text-xl font-semibold text-foreground text-center mb-6">
            {p.academicTitle}
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-6xl mx-auto">
            {p.items.map((proj, i) => (
              <motion.div key={i} variants={i % 2 === 0 ? slideLeft : slideRight} className="glass-card-hover p-5 md:p-6 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <span className="category-pill">{proj.category}</span>
                  <span className="text-xs text-muted-foreground">{proj.year}</span>
                </div>
                <h4 className="text-base md:text-lg font-semibold text-foreground mb-1.5">{proj.name}</h4>
                <p className="text-sm text-muted-foreground mb-4 flex-1 leading-relaxed">{proj.desc}</p>
                <div className="flex flex-wrap gap-2.5 md:gap-3">
                  {proj.tech.map((tech, idx) => (
                    <TechLogo key={tech} name={tech} index={idx} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;

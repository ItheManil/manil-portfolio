import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const easeOut: [number, number, number, number] = [0.25, 0.1, 0.25, 1];
const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } } };
const slideLeft = { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easeOut } } };

const EducationSection = () => {
  const { t } = useLanguage();
  const e = t.education;
  const programs = [
    { ...e.engineering, details: [] },
    { degree: e.degree, period: e.period, details: e.details },
  ];

  return (
    <section id="education" className="py-16 md:py-24 relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} transition={{ staggerChildren: 0.1 }}>
          <motion.h2 variants={fadeUp} className="section-heading text-center mb-8 md:mb-12">{e.title}</motion.h2>

          <motion.div variants={slideLeft} className="max-w-2xl mx-auto">
            <div className="relative space-y-6">
              <div className="timeline-line start-0" />
              {programs.map(({ degree, period, details }) => (
                <div key={degree} className="relative ps-6 md:ps-8">
                  <div className="timeline-dot absolute start-0 top-1 -translate-x-1/2 rtl:translate-x-1/2" />
                  <article className="glass-card p-5 md:p-6">
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-3">
                      <div>
                        <h3 className="flex items-start gap-2 mb-1 text-lg font-semibold text-foreground">
                          <GraduationCap className="w-4 h-4 mt-1.5 shrink-0 text-primary" aria-hidden />
                          {degree}
                        </h3>
                        <p className="text-sm text-primary font-medium">{e.school}</p>
                      </div>
                      <span className="category-pill shrink-0">{period}</span>
                    </div>
                    {details.length > 0 && (
                      <ul className="mt-3 space-y-2">
                        {details.map((detail) => (
                          <li key={detail} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-1.5 shrink-0" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;

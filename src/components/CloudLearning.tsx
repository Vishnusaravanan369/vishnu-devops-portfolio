import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';

const learningTopics = [
  '• AWS Cloud Fundamentals',
  '• Compute and Storage Services',
  '• Networking Fundamentals',
  '• High Availability and Fault Tolerance',
  '• Cloud Security and Shared Responsibility',
  '• AWS Architecture Fundamentals',
];

export function CloudLearning() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="mb-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1 }}
        className="mb-16 flex items-center gap-3"
      >
        <GraduationCap className="h-7 w-7 text-[#00d9ff]" />
        <h2 className="text-4xl font-extrabold">AWS Cloud Learning &amp; Hands-on Labs</h2>
      </motion.div>

      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 0.1 }}
        className="rounded-2xl border border-slate-700 bg-slate-900/40 p-8 backdrop-blur-xl transition-all duration-500 hover:border-[#00d9ff]/50"
      >
        <div
          className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div>
            <h3 className="text-2xl font-semibold text-slate-100">
              AWS Cloud Quest – Cloud Practitioner
            </h3>
            <p className="mt-1 text-slate-400">Amazon Web Services (AWS) | AWS Skill Builder</p>
          </div>
          <span className="inline-flex w-fit rounded-full border border-[#00ff88]/30 bg-[#00ff88]/10 px-3 py-1 text-sm font-semibold text-[#00ff88]">
            In progress
          </span>
        </div>

        <div className="space-y-5">
          <div>
            <h4 className="mb-2 text-lg font-semibold text-[#00d9ff]">Description</h4>
            <p className="leading-relaxed text-slate-300">
              Completed interactive AWS Cloud Quest challenges to develop practical knowledge of
              AWS cloud services, infrastructure, and cloud architecture concepts through hands-on
              learning activities.
            </p>
          </div>

          <div style={{ marginTop: '1.75rem' }}>
            <h4 className="mb-2 text-lg font-semibold text-[#00d9ff]">Skills demonstrated</h4>
            <ul className="list-inside list-disc space-y-1 text-slate-300">
              {learningTopics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
        </div>
      </motion.article>
    </section>
  );
}

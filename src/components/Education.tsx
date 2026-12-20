import { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, ExternalLink } from 'lucide-react';

export function Education() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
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
    <section ref={sectionRef} className="mb-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1 }}
        className="flex items-center gap-3 mb-16"
      >
        <GraduationCap className="w-7 h-7 text-[#3b82f6]" />
        <h2 className="text-4xl font-extrabold">Education & Certification</h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0 }}
          className="relative p-8 rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-slate-700 hover:border-[#00ff88]/50 transition-all duration-500"
        >
          <div className="flex gap-4">
            <GraduationCap className="w-6 h-6 text-[#00ff88] flex-shrink-0 mt-1" />
            <div className="w-full">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-2xl font-semibold text-[#00ff88]">
                  Bachelor of Engineering
                </h3>
                <a
                  href="https://drive.google.com/file/d/1E98I0s44JquJbgioB7q6JM_k-7ym4syD/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Bachelor of Engineering certificate"
                  title="View certificate"
                  className="flex-shrink-0 mt-1 text-slate-400 hover:text-[#00ff88] transition-colors duration-300"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
              <p className="text-lg text-slate-300 mb-1">Computer Science and Engineering</p>
              <p className="text-sm text-slate-400 mb-2">Annamalai University, Chidambaram</p>
              <p className="text-sm text-slate-400 mb-4">2020 - 2024</p>
              <div className="inline-block px-3 py-1 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/30">
                <span className="text-sm font-mono text-[#0000FF]">CGPA: 8.19</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certification Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.1 }}
          className="relative p-8 rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-slate-700 hover:border-[#00ff88]/50 transition-all duration-500">
          <div className="flex gap-4">
            <Award className="w-6 h-6 text-[#00ff88] flex-shrink-0 mt-1" />
            <div className="w-full">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-2xl font-semibold text-[#00ff88]">DevOps and SQL</h3>
                <a
                  href="https://drive.google.com/file/d/1-JZBxp96cER9aL5bnSCpng6sC_6c1Ran/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View DevOps and SQL certificate"
                  title="View certificate"
                  className="flex-shrink-0 mt-1 text-slate-400 hover:text-[#00ff88] transition-colors duration-300"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
              <p className="text-lg text-slate-300 mb-1">QSpiders, Bengaluru</p>
              <p className="text-sm text-slate-400 mb-4">AUG 2024 - MAR 2025</p>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <span className="text-[#00ff88]">▸</span>
                  <p className="text-sm text-slate-400">Hands-on training in SQL and databases</p>
                </div>
                <div className="flex gap-2">
                  <span className="text-[#00ff88]">▸</span>
                  <p className="text-sm text-slate-400">CI/CD, Git, and DevOps practices</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certification Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.1 }}
          className="relative p-8 rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-slate-700 hover:border-[#00ff88]/50 transition-all duration-500">
          <div className="flex gap-4">
            <Award className="w-6 h-6 text-[#00ff88] flex-shrink-0 mt-1" />
            <div className="w-full">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-2xl font-semibold text-[#00ff88]">AWS ECS Gateway Foundations</h3>
                <a
                  href="https://drive.google.com/file/d/1BLmT0qJQbinPR6b_Foi_2lFXb-yBjahG/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View AWS ECS Gateway Foundations certificate"
                  title="View certificate"
                  className="flex-shrink-0 mt-1 text-slate-400 hover:text-[#00ff88] transition-colors duration-300"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
              <p className="text-lg text-slate-300 mb-1">AWS Training & Certification</p>
              <p className="text-sm text-slate-400 mb-4">November 28, 2026</p>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <span className="text-[#00ff88]">▸</span>
                  <p className="text-sm text-slate-400">Completed foundational training on deploying, networking, and managing containerized workloads on Amazon Elastic Container Service (ECS).</p>
                </div>
                <div className="flex gap-2">
                  <span className="text-[#00ff88]">▸</span>
                  <p className="text-sm text-slate-400">Covered container orchestration concepts, service routing/gateway integration, and AWS cloud deployment best practices.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

 {/* Certification Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.1 }}
          className="relative p-8 rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-slate-700 hover:border-[#00ff88]/50 transition-all duration-500">
          <div className="flex gap-4">
            <Award className="w-6 h-6 text-[#00ff88] flex-shrink-0 mt-1" />
            <div className="w-full">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-2xl font-semibold text-[#00ff88]">DevOps Internship</h3>
                <a
                  href="https://drive.google.com/file/d/1-av1V_f1If6jKeTM-U8YvFP0REZiWEP4/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View DevOps Internship certificate"
                  title="View certificate"
                  className="flex-shrink-0 mt-1 text-slate-400 hover:text-[#00ff88] transition-colors duration-300"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
              <p className="text-lg text-slate-300 mb-1"> Internship Studio (iStudio)</p>
              <p className="text-sm text-slate-400 mb-4">MAR 2025 - JUN 2025 </p>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <span className="text-[#00ff88]">▸</span>
                  <p className="text-sm text-slate-400">Completed hands-on DevOps training and practical internship workflows covering containerization, server deployment, and automation.</p>
                </div>
                <div className="flex gap-2">
                  <span className="text-[#00ff88]">▸</span>
                  <p className="text-sm text-slate-400">Worked with tools like Docker, Jenkins, and Apache Tomcat to build and manage deployment pipelines.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { FaCode } from 'react-icons/fa';

const stackCategories = [
  {
    title: 'LANGUAGES',
    items: ['javascript', 'python', 'java', 'html5', 'css3'],
  },
  {
    title: 'WEB & FRAMEWORKS',
    items: ['react', 'django', 'spring boot', 'tailwind', 'vite', 'rest apis'],
  },
  {
    title: 'DATABASES & TOOLS',
    items: ['mysql', 'git', 'github', 'linux', 'ai tools'],
  },
];

export default function About() {
  return (
    <section id="about" className="w-full">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2 text-neutral-800 font-medium text-sm sm:text-base">
          <FaCode className="text-neutral-500" size={15} />
          <span>Technologies & Stack</span>
        </div>
      </div>

      {/* Categorized Terminal-Style Stack Container */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="relative rounded-xl border border-neutral-200 bg-neutral-50/80 p-5 sm:p-6 overflow-hidden"
      >
        {/* Subtle Ambient Code Rain Effect */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[radial-gradient(#0284c7_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="relative z-10 space-y-6">
          {stackCategories.map((category, index) => (
            <div
              key={category.title}
              className={`space-y-3 ${
                index !== stackCategories.length - 1
                  ? 'border-b border-neutral-200 pb-6'
                  : ''
              }`}
            >
              {/* Category Title */}
              <h3 className="text-xs font-mono tracking-widest text-neutral-500 font-semibold uppercase">
                {category.title}
              </h3>

              {/* Items Flex Wrap Grid */}
              <div className="flex flex-wrap gap-2.5">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-xs sm:text-sm text-sky-800 bg-sky-50 border border-sky-200 rounded-md px-3.5 py-1.5 hover:border-sky-400 hover:text-sky-950 hover:bg-sky-100 transition-all duration-200 shadow-sm cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

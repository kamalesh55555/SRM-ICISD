import { motion } from "framer-motion";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  bgImage?: string;
}

export const PageHero = ({
  title,
  subtitle,
  bgImage = "/srm-campus.jpg",
}: PageHeroProps) => {
  return (
    <section
      className="
        relative
        h-[70vh]
        min-h-[460px]
        flex
        items-center
        justify-center
        overflow-hidden
      "
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-plum-950/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-plum-950 via-plum-950/35 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(216,168,130,0.12),transparent_70%)]" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[15%] w-2 h-2 bg-champagne-300/35 rounded-full blur-[1px]"
        />
        <motion.div
          animate={{ y: [0, 15, 0], opacity: [0.1, 0.25, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[60%] right-[20%] w-1.5 h-1.5 bg-plum-300/30 rounded-full blur-[1px]"
        />
        <motion.div
          animate={{ y: [0, -12, 0], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[40%] left-[70%] w-1 h-1 bg-white/15 rounded-full"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 text-center px-6 max-w-5xl"
      >
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-champagne-50 mb-6">
          {title}
        </h1>

        {subtitle && (
          <p className="text-plum-100/85 text-base md:text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto">
            {subtitle}
          </p>
        )}
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 200"
          className="w-full h-[160px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0,120 C360,200 720,160 1080,180 1260,190 1380,150 1440,130 L1440,200 L0,200 Z"
            fill="#FAF8FD"
            fillOpacity="0.4"
          />
          <path
            d="M0,100 C240,180 480,180 720,140 960,100 1200,80 1440,110 L1440,200 L0,200 Z"
            fill="#FAF8FD"
          />
        </svg>
      </div>
    </section>
  );
};

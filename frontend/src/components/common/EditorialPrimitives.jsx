import { motion } from 'framer-motion';

export function EditorialSectionHeader({
  kicker,
  title,
  subtitle,
  align = 'left',
  theme = 'light',
  wide = false,
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';
  const widthClass = wide ? 'max-w-3xl' : 'max-w-2xl';
  const titleColor = theme === 'dark' ? 'text-[#FDF9F3]' : 'text-[#0B1F4B]';
  const kickerColor =
    theme === 'dark'
      ? 'bg-[#1AA3D9]/20 text-[#BDE6F5] border-[#BDE6F5]/30'
      : 'bg-[#BDE6F5]/55 text-[#0B1F4B] border-[#1AA3D9]/35';
  const bodyColor = theme === 'dark' ? 'text-[#BDE6F5]/85' : 'text-[#0B1F4B]/75';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex ${widthClass} flex-col ${alignClass}`}
    >
      {kicker && (
        <span
          className={`kicker-pill inline-flex items-center gap-2 rounded-full border px-3.5 py-1 ${kickerColor}`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#1AA3D9]" />
          <span>{kicker}</span>
        </span>
      )}
      <h2
        className={`font-display mt-3.5 text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem] ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-base leading-relaxed sm:text-[1.05rem] ${bodyColor}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export function ActionButton({
  children,
  variant = 'primary',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  className = '',
}) {
  const base =
    'inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold tracking-[0.02em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3D9] cursor-pointer';
  const variants = {
    primary:
      'bg-[#0B1F4B] text-[#FDF9F3] hover:bg-[#15316E] border border-[#0B1F4B] shadow-sm',
    cyan:
      'bg-[#1AA3D9] text-[#FDF9F3] hover:bg-[#1186B5] border border-[#1AA3D9] shadow-sm',
    outline:
      'bg-[#FDF9F3] text-[#0B1F4B] border border-[#0B1F4B]/25 hover:border-[#1AA3D9] hover:bg-[#BDE6F5]/30',
    ghostIvory:
      'bg-[#FDF9F3] text-[#0B1F4B] hover:bg-[#BDE6F5] border border-[#FDF9F3]',
  };

  const motionProps = {
    whileHover: { y: -1.5 },
    whileTap: { scale: 0.985 },
    transition: { duration: 0.18 },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        className={`${base} ${variants[variant]} ${className}`}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}

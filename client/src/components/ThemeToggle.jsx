import { motion } from 'framer-motion'
import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'

  return (
    <motion.button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      whileTap={{ scale: 0.94 }}
      whileHover={{ scale: 1.05 }}
    >
      <motion.span
        className="theme-toggle__track"
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
      >
        <motion.span
          className="theme-toggle__thumb"
          layout
          initial={false}
          animate={{ x: isDark ? 0 : 28 }}
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        />
        <span className="theme-toggle__icons">
          <FiMoon aria-hidden className={isDark ? 'active' : ''} />
          <FiSun aria-hidden className={!isDark ? 'active' : ''} />
        </span>
      </motion.span>
    </motion.button>
  )
}

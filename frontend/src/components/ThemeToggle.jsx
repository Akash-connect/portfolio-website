import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    document.body.classList.remove('dark', 'light')
    document.body.classList.add(theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'))
  }

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      <span className="toggle-dot"></span>
      {theme === 'dark' ? 'DARK' : 'LIGHT'}
    </button>
  )
}
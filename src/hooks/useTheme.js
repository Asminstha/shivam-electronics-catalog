import { useState, useEffect } from 'react';

export const useTheme = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check localStorage
    const saved = localStorage.getItem('theme-preference');
    if (saved === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(prev => {
      const newValue = !prev;
      
      if (newValue) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme-preference', 'dark');
        console.log('✅ Dark mode ON');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme-preference', 'light');
        console.log('✅ Light mode ON');
      }
      
      return newValue;
    });
  };

  return { isDark, toggleTheme };
};
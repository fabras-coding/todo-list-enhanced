import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import tailwindLogo from './assets/tailwind-css-svgrepo-com.svg'
import heroImg from './assets/hero.png'
import './App.css'
import TodoList from './components/Todo/TodoList'
import ThemeToggle from './components/ThemeToggle/ThemeToggle'

function App() {

  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  }

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <div>
      
      <div className="bg-white dark:bg-gray-900 text-black dark:text-white min-h-screen transition-colors">
        <section id="center">
          <div className="flex justify-end mb-4 w-full mr-10">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          </div>
          <div className="hero">
            <img src={heroImg} className="base" width="170" height="179" alt="" />
            <img src={reactLogo} className="framework" alt="React logo" />
            <img src={tailwindLogo} className="vite" alt="Tailwind logo" />
          </div>
          <div>
            <h1 className="text-gray-700 dark:text-gray-300">Get started with</h1>
            <h1 className="text-4xl font-bold text-purple-500 dark:text-purple-400">
              Tailwind !
            </h1>
            <TodoList />

          </div>

        </section>

      </div>
    </div>

  )
}

export default App

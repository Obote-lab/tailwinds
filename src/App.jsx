import { useState } from "react";


function App() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState("light")

  return (
    <div
      className={`${theme} min-h-screen  text-slate-900 dark:text-primary dark:bg-background`}
    >
      {/* Navbar */}
      <div className="flex items-center justify-between p-4">
        <div className="font-bold">Logo</div>

        {/* Desktop Nav  */}
        <div className="hidden sm:flex gap-2">
          <span>Home</span>
          <span>About</span>
          <span>Contact</span>
          <button
            className="text-xl font-bold cursor-pointer"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? "☾" : "☼"}
          </button>
        </div>

        <button
          className="text-xl font-bold cursor-pointer sm:hidden"
          onClick={() => setOpen(!open)}
        >
          '''
        </button>
      </div>

      {/* Mobile */}
      {open && (
        <div className="flex flex-col items-center gap-2 text-slate-900  dark:text-white p-4 sm:hidden">
          <span>Home</span>
          <span>About</span>
          <span>Contact</span>
          <button
            className="text-xl font-bold cursor-pointer sm:hidden"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? "☾" : "☼"}
          </button>
        </div>
      )}

      <div className="grid  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 dark:text-white text-white p-6 gap-6 text-center font-semibold text-xl sm:text-sm">
        <div className="bg-slate-500 p-2 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature One
        </div>
        <div className="bg-slate-500 p-2 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature Two
        </div>
        <div className="bg-slate-500 p-2 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature Three
        </div>
        <div className="bg-slate-500 p-2 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature Four
        </div>
        <div className="bg-slate-500 p-2 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature Five
        </div>
        <div className="bg-slate-500 p-2 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature Six
        </div>
        <div className="bg-slate-500 p-2 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature Seven
        </div>
        <div className="bg-slate-500 p-2 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature Eight
        </div>
        <div className="bg-slate-500 p-2 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature Nine
        </div>
        <div className="bg-slate-500 p-2 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature Ten
        </div>
        <div className="bg-slate-500 p-2 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature Eleven
        </div>
        <div className="bg-slate-500 p-2 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature Twelve
        </div>
      </div>
    </div>
  );
}

export default App

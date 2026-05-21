


import logo from '../../public/logo.png'; 
import { useState } from "react";
import Modal from "./Modal";
export default function Header() {
    const [open, setOpen] = useState(false);

    return(<>
    
     <header
  className="
    w-full
    min-h-[70px]
    flex
    items-center
    justify-between
    px-4
    sm:px-6
    lg:px-10
    py-3
    bg-white
    shadow-sm
    relative
    z-50
  "
>

  {/* LEFT */}
  <div className="flex items-center gap-3 lg:gap-5">

    {/* LOGO */}
    <div
      className="
        bg-contain
        bg-no-repeat
        bg-left
        w-[40px]
        h-[40px]
        sm:w-[45px]
        sm:h-[45px]
        lg:w-[50px]
        lg:h-[50px]
        shrink-0
      "
      style={{
        backgroundImage: `url(${logo})`,
      }}
    ></div>

    {/* DESKTOP MENU */}
    <menu className="hidden lg:flex items-center gap-6">

      <a
        href="/"
        className="text-slate-800 font-medium transition-all duration-300 hover:text-[#0c91fe] underline decoration-transparent hover:decoration-[#0c91fe] decoration-2 underline-offset-8"
      >
        Главная
      </a>

      <a
        href="/about"
        className="text-slate-800 font-medium transition-all duration-300 hover:text-[#0c91fe] underline decoration-transparent hover:decoration-[#0c91fe] decoration-2 underline-offset-8"
      >
        О нас
      </a>

      <a
        href="/portfolio"
        className="text-slate-800 font-medium transition-all duration-300 hover:text-[#0c91fe] underline decoration-transparent hover:decoration-[#0c91fe] decoration-2 underline-offset-8"
      >
        Портфолио
      </a>

      <a
        href="/services"
        className="text-slate-800 font-medium transition-all duration-300 hover:text-[#0c91fe] underline decoration-transparent hover:decoration-[#0c91fe] decoration-2 underline-offset-8"
      >
        Услуги
      </a>

      <a
        href="/contact"
        className="text-slate-800 font-medium transition-all duration-300 hover:text-[#0c91fe] underline decoration-transparent hover:decoration-[#0c91fe] decoration-2 underline-offset-8"
      >
        Контакт
      </a>

    </menu>

  </div>

  {/* RIGHT */}
  <div className="flex items-center gap-3 sm:gap-5 flex-row-reverse">

    {/* PHONE BUTTON */}
    <button
      className="
        w-[50px]
        h-[50px]
        sm:w-[60px]
        sm:h-[60px]
        cursor-pointer
        bg-blue-500
        hover:bg-blue-600
        rounded-full
        transition-colors
        flex
        items-center
        justify-center
        text-white
        shadow-md
      "
      onClick={() => setOpen(true)}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    </button>

    {/* LANGUAGE */}
    <div className="relative group flex items-center">

      <button
        className="
          flex
          items-center
          gap-1.5
          px-3
          py-2
          rounded-[8px]
          border
          border-slate-200/60
          bg-white/80
          backdrop-blur-md
          text-slate-800
          font-medium
          text-sm
          transition-all
          duration-300
          hover:border-[#0c91fe]/50
          hover:text-[#0c91fe]
          cursor-pointer
        "
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>

        <span className="hidden sm:block">RU</span>

        <svg
          className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>

      {/* DROPDOWN */}
      <div
        className="
          absolute
          top-full
          right-0
          mt-2
          w-28
          bg-white/90
          backdrop-blur-lg
          border
          border-slate-100
          rounded-2xl
          shadow-xl
          overflow-hidden
          opacity-0
          invisible
          translate-y-2
          transition-all
          duration-300
          group-hover:opacity-100
          group-hover:visible
          group-hover:translate-y-0
          z-50
        "
      >

        <div className="p-1 flex flex-col gap-0.5">

          <button className="w-full text-left px-3 py-1.5 text-xs font-semibold text-[#0c91fe] bg-[#0c91fe]/10 rounded-xl transition-colors">
            Русский
          </button>

          <button className="w-full text-left px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0c91fe] hover:bg-slate-50 rounded-xl transition-colors">
            English
          </button>

          <button className="w-full text-left px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0c91fe] hover:bg-slate-50 rounded-xl transition-colors">
            O'zbekcha
          </button>

          <button className="w-full text-left px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0c91fe] hover:bg-slate-50 rounded-xl transition-colors">
            Тоҷикӣ
          </button>

        </div>

      </div>

    </div>

    {/* MOBILE MENU BUTTON */}
    <button
      className="
        lg:hidden
        w-[45px]
        h-[45px]
        rounded-xl
        border
        border-slate-200
        flex
        items-center
        justify-center
        text-slate-700
        hover:bg-slate-50
        transition-all
      "
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
    </button>

  </div>

</header>
                <Modal isOpen={open} onClose={() => setOpen(false)} />

    
    </>)
}
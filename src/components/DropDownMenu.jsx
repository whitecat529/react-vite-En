import { useState, useRef, useEffect } from "react";

export default function ChapterMenu({ctx}) {
  const audio = ctx.audioRef.current
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const index = ctx.book.current_chapter
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {

        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div  ref={menuRef}>
      {/* Hamburger Button */}
      <button
        onClick={() => setOpen(!open)}
        className="p-4 rounded hover:bg-gray-200 "
      >
      <div className="relative w-4 h-3 flex flex-col justify-between">
        <span className="block h-0.5 bg-black/80" />
        <span className="block h-0.5 bg-black/80" />
        <span className="block h-0.5 bg-black/80" />

        <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-red-500 p-1 text-xs text-white flex items-center justify-center">
          {ctx.book.current_chapter}
        </div>
      </div>

      </button>

      {/* Dropdown */}
      {open && (
        <div className="
        absolute
        top-full right-0

        bg-white shadow-md
        max-h-[calc(100vh-60px)]
        overflow-y-auto
        z-50 "
            >
          <ul className="py-1 z-500">
            {ctx.book.chapters.map((chapter, i) => (
              <li key={i}>
                <button
                  onClick={() => {
                    ctx._dispatch({type:'change_chapter',payload:chapter})
                    setOpen(false);
                    ctx.refresh() // 点击后收起菜单
                  }}
                  className={`
                    px-4 py-3 hover:bg-gray-100
                    ${i === index ? "underline font-semibold" : ""}
                  `}
                >
                  {`chapter ${i}`}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

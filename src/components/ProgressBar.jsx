import { useRef, useEffect, useState } from 'react';

export default function ProgressBar({ctx}) {
  const inputRef = useRef(null);

  const {value,duration} = useProgress({ctx})

  return (
    <div>
      <input
        ref={inputRef}
        type="range"
        min={0}
        max={duration}
        value={value}
        className="w-full h-[1px] rounded-full appearance-none cursor-pointer bg-transparent"
        style={{
              background: `linear-gradient(to right,
                white ${value / duration * 100}%,
                rgba(255,255,255,0.15) ${value / duration * 100}%
              )`,
            }}
        onChange={(e) =>{
          ctx.dispatch({
            type: 'change_progress',
            payload: e.target.value,
          })
        }
      }
      />
    </div>
  );
}
function useProgress({ctx}) {
  const [progress, setProgress] = useState(0);

  const audio = ctx.audioRef.current;

  const chapter_index = ctx.book.current_chapter;
  const chapter = ctx.book.chapters[chapter_index]
  const start = ctx.book.texts[chapter.start].start;
  const end = ctx.book.texts[chapter.end].end;
  const duration = Math.max(0, end - start)

  useEffect(() => {
    const handle = () => {
      const value = (audio.currentTime - start);
      setProgress(value);
    };

    audio.addEventListener('timeupdate', handle);
    return () => audio.removeEventListener('timeupdate', handle);
  },[start]);
  return {value:progress,duration}
}

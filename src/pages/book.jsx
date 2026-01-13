import {useEffect} from 'react'
import{useNavigate} from 'react-router-dom'
import {navigate} from '../libs/useRouter'
import Player from '../components/Player'
import DropDownMenu from '../components/DropDownMenu'
import useSwipe from '../libs/useSwipe'

export default function Book({ctx}){
  const audio = ctx.audioRef.current;
  const swipeHandler = useSwipe({
    onSwipeRight:()=>ctx.dispatch({type:'show_page',payload:ctx.book})
  })
  useEffect(()=>{
    const ele = document.getElementById(`_${ctx.book.current_subtitle_index}`)

    if(ele){
      ele.scrollIntoView({
          behavior: "smooth",
          block: "center"
        })
    }

    },[ctx.book.current_subtitle_index])

  return(
    <div className='h-[100vh]'>
      <div {...swipeHandler} className='fixed top-0 h-[10%] w-full bg-white flex justify-between items-center' >
        <img src={URL.createObjectURL(ctx.book.cover)}
            className={`h-[60px] w-[60px] rounded-full p-3 ${audio.paused?'': 'animate-spin'}`}
            onClick = {()=>ctx.dispatch({type:'back_page',payload:ctx.book})}
          />
        <span  onClick={()=>ctx.dispatch({type:'show_page',payload:ctx.book})}>{ctx.book.title}</span>

          <DropDownMenu {...{ctx}} />

      </div>
      <div className=' voerflow-auto flex flex-col place-content-center bg-pink-100 pt-10 pb-17' >
        <div className="overflow-y-auto p-6">
          {ctx.book.visibleSentences.map((s, i) => {
            const isActive = ctx.book.current_subtitle_index === s.index
            return (
              <div
                onClick={()=>{ctx.dispatch({type:"play_pause_sentence",payload:s})}}
                id={`_${s.index}`}
                key={i}
                className={`transition-all duration-300 py-3 ${
                  isActive
                    ? "text-3xl text-[#8243d1] font-bold"
                    : "text-2xl text-black/70"
                }`}
              >
                {s.text}
              </div>
            );
          })}
        </div>
      </div>
      <div className="opacity-60 fixed bottom-0 left-0 right-0 h-77 z-50">
        <div
          className="
            absolute inset-0
            bg-gradient-to-t from-[#2e04a5fa] via-[#8a72cdbf] to-transparent
            backdrop-blur-md
            pointer-events-none
            -z-10
          "
        />

        <Player {...{ ctx }} />
      </div>
  </div>

  )

}

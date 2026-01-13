import Player from '../components/Player.jsx'
import DropDownMenu from '../components/DropDownMenu'
import useSwipe from '../libs/useSwipe'
import BackGround from '../components/BackGround'

export default function Line({ctx}){
  const audio = ctx.audioRef.current
  const index = ctx.book.current_subtitle_index
  const swipeHandler = useSwipe({
    onSwipeRight:()=>ctx.dispatch({type:'show_page',payload:ctx.book}),
    onTap:()=>ctx.dispatch({type:'play_pause_sentence',payload:ctx.book.texts[index]}),
    onSwipeUp:()=>ctx.dispatch({type:'up_singleText'}),
    onSwipeDown:()=>ctx.dispatch({type:'down_singleText'})
  })

  const text = ctx.book.texts[ctx.book.current_subtitle_index]
  return(
    <div className='h-[100vh] flex flex-col '  {...swipeHandler}>
      <div  className='select-none touch-none fixed top-0 h-[10%] w-full bg-white flex justify-between items-center' >
        <img src={URL.createObjectURL(ctx.book.cover)}
        className={`h-[60px] w-[60px] rounded-full p-3 ${audio.paused?'': 'animate-spin'}`}
        onClick={()=>ctx.dispatch({type:"back_page",payload:ctx.book})}
        />
        <span onClick={()=>ctx.dispatch({type:'show_page',payload:ctx.book})}>{ctx.book.title}</span>
        <DropDownMenu {...{ctx}} />
      </div>
      <div className="flex-1 flex items-center justify-center relative">

        <BackGround {...ctx.book}/>
        <div className="flex-1 flex items-center justify-center z-10">{text.text}</div>
      </div>
      <div className="opacity-60 fixed bottom-0 left-0 right-0 h-77 z-10">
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

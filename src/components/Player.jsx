import {useState,useEffect,useRef} from 'react'
import ProgressBar from './ProgressBar'
export default function Player({ctx}){
  const audio = ctx.audioRef.current
  return(
   <div className="w-full pt-2 ">
     <div className="flex place-items-center place-content-center items-center gap-6 mt-4">
       <button
         aria-label="本曲回到开始"
         title="回到本曲开始"
         onClick={()=>{
           ctx.dispatch({type:'change_chapter',payload: 0})
         }}

       >
       {/* ↺ symbol as SVG */}
       <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
         <path d="M21 10a9 9 0 1 0 .2 3.1" />
         <path d="M21 10v-4h-4" />
       </svg>
     </button>

        <button
          aria-label="上一曲"
          title="上一曲"
          onClick={()=>ctx.dispatch({type:'change_chapter',payload:-1})}
        >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white" aria-hidden="true" role="img" xmlns="http://www.w3.org/2000/svg">

          <path d="M15 6 L7 12 L15 18 Z M17 6h2v12h-2z" />
          </svg>
        </button>

        <div className='w-8 h-8 rounded-full bg-white flex place-items-center place-content-center '
         >
          <button
            aria-label={audio.paused? "播放" : "暂停"}
            title={audio.paused? "播放" : "暂停"}
            onClick={()=>{ctx.dispatch({type:'play_pause_sentence',payload:-3})}}
            >
            {audio.paused? (
              <svg className="w-3 h-3" viewBox="0 0 10 12" fill="currentColor" aria-hidden="true">
                <path d="M0 0v12l10-6z" />
              </svg>


            ) : (
              <svg className="w-3 h-3" viewBox="0 0 10 12" fill="currentColor" aria-hidden="true">
                <path d="M0 0h3v12H0zM7 0h3v12H7z" />
              </svg>

            )}
          </button>
        </div>

        <button
          aria-label="下一曲"
          title="下一曲"
          onClick={()=>ctx.dispatch({type:'change_chapter',payload:1})}
        >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white">
          <path d="M9 6 L17 12 L9 18 Z M7 6h-2v12h2z"/>
        </svg>
        </button>
        <button

        title={ctx.play_mod ==='none'? '循环关闭': ctx.play_mod ==='all'? '全部循环':'单曲循环'}
        onClick={()=>ctx.dispatch({type:'set_loop_play'})}
        >
          {/* 根据模式显示不同 icon */}
          {ctx.play_mod === "none" && (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white" aria-hidden="true">
              {/* loop off (outline) */}
              <path d="M7 7h10v2H7zM7 15h10v2H7z" />
            </svg>
          )}
          {ctx.play_mod === "all" && (
            <svg className="w-4 h-4 " viewBox="0 0 24 24" fill="white" aria-hidden="true">
              {/* loop all */}
              <path d="M7 7h10v2l3-3-3-3v2H7a5 5 0 0 0 0 10h1v-2H7a3 3 0 0 1 0-6zM17 17H7v-2l-3 3 3 3v-2h10a5 5 0 0 0 0-10h-1v2h1a3 3 0 0 1 0 6z"/>
            </svg>
          )}
          {ctx.play_mod === "one" && (
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white" aria-hidden="true">
              {/* loop one: show numeral 1 inside loop */}
              <path d="M7 7h10v2l3-3-3-3v2H7a5 5 0 0 0 0 10h1v-2H7a3 3 0 0 1 0-6zM17 17H7v-2l-3 3 3 3v-2h10a5 5 0 0 0 0-10h-1v2h1a3 3 0 0 1 0 6z"/>
              <text x="12" y="15.2" textAnchor="middle" fontSize="8" fontWeight="700" fill="white">1</text>
            </svg>
          )}
        </button>
     </div>
     <ProgressBar {...{ctx}}/>
   </div>
  )
}

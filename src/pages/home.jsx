import PI from '../components/PI'
import Add_label from '../components/Add_label'
import DeleteConfirm from '../components/DeleteConfirm'
export default function Home({ctx}){
return(
  <div className="no-scrollbar overflow-y-auto bg-pink-200 pt-6">
    <div>
      {  ctx.book && (
        <div className="fixed top-0 w-full h-[40px] bg-gradient-to-r from-[#8643d1b8] to-[#fc0ad6e3] text-white flex items-center justify-center z-[9999999]">
          {(ctx.audioRef.current && ctx.audioRef.current.paused) ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-6 h-6 cursor-pointer"
              onClick={() => ctx.dispatch({ type: "play_pause_sentence",payload:-3 })}
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-6 h-6 cursor-pointer"
              onClick={() => ctx.dispatch({ type: "play_pause_sentence",payload:-3 })}
            >
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
            </svg>

          )}

          <div className="px-8 text-sm md:text-base">{ctx.book.title}</div>

          <div className='cursor-pointer' onClick={()=>ctx.dispatch({type:'open_book',payload:ctx.book})}>
          <svg width="24" height="24">
            <circle cx="12" cy="12" r="10" stroke="white" stroke-width="2" fill="none" />
            <polyline points="12,18 18,12 12,6" stroke="white" stroke-width="2" fill="none" />
          </svg>

          </div>
        </div>
      ) }
    </div>

    <div className='bg-white p-2 m-8 rounded-2xl'>
      <h2 className="mb12 px-4">
        <div className="font-condensed text-2xl text-primary-900 pt-1 py-4">
          <span className="font-lora italic font-heavy text-2xl text-gray-800">Action Makes Everything Possible.</span>
          <span className='block text-right text-xs font-bold '> —— from the developer</span>
        </div>
      </h2>
    </div>

    <div className="px-6 pb-6 z-1">
      <div className="grid grid-cols-2 gap-4 overflow-y-auto sm:grid-cols-4 lg:grid-cols-2">
        {
          ctx.books && ctx.books.map((book,i)=>
              <PI key={i} {...{ctx,book,i}} />
              )
          }
        </div>
      </div>

      <Add_label {...{ctx}} />
      {
        ctx.delete_book && <DeleteConfirm {...{ctx}} />
      }
    </div>
  )
}

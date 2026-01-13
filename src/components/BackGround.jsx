import React, {memo} from 'react'

function BackGround(book){
  console.log(book.cover,'cover');
  return(
    <div className='bg-cover bg-center'
      onClick={()=>ctx.dispatch({type:'play_pause_sentence',payload:book.current_subtitle_index})}
      style={{backgroundImage: `url(${URL.createObjectURL(book.cover)})`,}}
    >
    </div>
  )
}

export default React.memo(BackGround)

export function change_play(ctx,index,from_time_update) {
  const audio = ctx.audioRef.current
  ctx.book.visibleSentences = ctx.book.texts.slice(Math.max(0,index - 15), Math.min(index + 15, ctx.book.texts.length))
  if(from_time_update)return

  audio.currentTime = ctx.book.texts[index].start
}

export async function play_pause_sentence(ctx,sentence){
  let index = ctx.book.current_subtitle_index, audio = ctx.audioRef.current

  if(sentence.index!==undefined){   //  .index 直接点击句子
    if(audio.paused){
      ctx.book.current_subtitle_index = sentence.index
      audio.play()
    }
    else{
      index = sentence.index
      ctx.book.current_subtitle_index = index
      audio.pause()

      localStorage.setItem('play_state',JSON.stringify({bookId:ctx.book.id, index:ctx.book.current_subtitle_index,time:audio.currentTime}))
      return
    }
  }
  else{
    switch (sentence) {
      case -1:
        index = ctx.book.current_subtitle_index--  // -1，-2： 上下翻动句子
        break;
      case -2:
        index = ctx.book.current_subtitle_index++
        break;
      case -3:  // -3：播放键
        audio.paused?audio.play():audio.pause()
        break
    }
  }
  ctx.book.current_subtitle_index = index =  index<0?0:Math.min(index,ctx.book.texts.length)
  ctx.book.current_chapter = ctx.book.chapters.findIndex((ch)=>index>=ch.start&&index<=ch.end)
  change_play(ctx,index)
}

export function change_chapter(ctx,chapter) {
  const audio = ctx.audioRef.current
  let chapter_index = ctx.book.current_chapter
  if(chapter.index!==undefined){

      ctx.book.current_chapter = chapter.index
      chapter_index = chapter.index
      ctx.book.current_subtitle_index = chapter.start
  }
  else{
    switch (chapter) {
      case 1:
        chapter_index = ctx.book.current_chapter = Math.min(ctx.book.current_chapter+1,ctx.book.chapters.length-1)
        break;
      case -1:
        chapter_index = ctx.book.current_chapter = Math.max(ctx.book.current_chapter-1,0)
        break;
    }
  }
  ctx.book.current_subtitle_index = ctx.book.chapters[chapter_index].start
  change_play(ctx,ctx.book.current_subtitle_index)
}


export function time_update(ctx){
  const audio = ctx.audioRef.current
  const time = audio.currentTime
  let index =  ctx.book.current_subtitle_index

  if(time<=ctx.book.texts[index].end) {
    return
  }

  const chapter_index = ctx.book.current_chapter = ctx.book.chapters.findIndex((ch)=>ch.start<= index && ch.end >= index)
  if(index >= ctx.book.chapters[chapter_index].end) {
    switch (ctx.play_mod) {
      case 'one':
      if(time>= ctx.book.texts[index].end)
        index = ctx.book.chapters[chapter_index].start
        ctx.book.current_subtitle_index = index
        console.log('one',index, chapter_index);
        change_play(ctx,index)
        ctx.refresh()
        return

      case 'none':
        audio.pause()
        ctx.refresh()
        return
    }
  }

    ctx.book.current_subtitle_index ++
    change_play(ctx,ctx.book.current_subtitle_index,true)
    ctx.refresh()
}


export function change_progress(ctx,value){
  const audio = ctx.audioRef.current
  const ch = ctx.book.current_chapter
  const start = ctx.book.texts[ctx.book.chapters[ch].start].start
  const time = Number(value)  + start
  const index = ctx.book.texts.findIndex((text)=>text.start <= time && time <= text.end)
  ctx.book.current_subtitle_index = index

  ctx.book.visibleSentences = ctx.book.texts.slice(Math.max(0,index - 15), Math.min(index + 15, ctx.book.texts.length-1))
  audio.currentTime = time
}

export function set_loop_play(ctx){
  const audio = ctx.audioRef.current
  switch (ctx.play_mod) {
    case 'none':
      ctx.play_mod = 'one'
      break;

    case 'one':
      ctx.play_mod = 'all'
      break;

    case 'all':
      ctx.play_mod = 'none'
      break;
  }
}

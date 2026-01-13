import IDB from '../indexedDB'
import {file_parse} from '../fileHandler/file_parse'
import {navigate} from '../useRouter'
import {change_play} from './audioHandler'

export async function add_book(ctx){
  const file = event.target.files[0];
  const {book,audio} = await file_parse(file)
  await ctx.db.add('audios', audio);
  await ctx.db.add('books',book)
  let found = ctx.books.findIndex(({id})=>book.id==id)

  if(found!==-1)
    {ctx.books[found] = book}
  else
    {ctx.books.push(book)}
}

export async function open_book(ctx,book){
  const audio = ctx.audioRef.current;
  ctx.book = book;
  const audioFile = await ctx.db.get("audios", book.id);
  if (!audioFile?.audio) return
  audio.src = URL.createObjectURL(audioFile.audio);
  let index = ctx.book.current_subtitle_index = ctx.book.current_subtitle_index == undefined ? 0:ctx.book.current_subtitle_index
  ctx.book.current_chapter =  ctx.book.chapters.findIndex((ch)=>ch.start<=index && index<= ch.end)

  ctx.book.visibleSentences = ctx.book.texts.slice(Math.max(0,index-15),Math.min(index+15,ctx.book.texts.length))
  navigate("/book");
}

export function show_page(ctx,book){
  if(ctx.path == '/book') {
    navigate('#/line')
  }
  else {
    navigate('#/book')
  }
}

export function back_page(book){
  if(window.location.hash=='#/line'){
    navigate('#/book')
  }
  else if(window.location.hash=='#/book'){
    navigate('')
  }
}

export function up_singleText(ctx) {
  let index = ++ctx.book.current_subtitle_index;
  if (index >= ctx.book.texts.length) {
    index = ctx.book.current_subtitle_index = ctx.book.texts.length - 1;
  }
  change_play(ctx, index);
  if(ctx.audioRef.current.paused) ctx.audioRef.current.play()

}

export function down_singleText(ctx) {
  let index = --ctx.book.current_subtitle_index;
  if (index <= 0) {
    index = ctx.book.current_subtitle_index = 0;
  }
  change_play(ctx, index);
  if(ctx.audioRef.current.paused) ctx.audioRef.current.play()
}


export function delete_book(ctx,book){
  ctx.delete_book = book
}

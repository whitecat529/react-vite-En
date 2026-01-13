import IDB from '../indexedDB.js'

export default async function load_books(ctx){
    ctx.db = new IDB("library", 1, {
      "books": {keyPath:"id"},
      "audios": {keyPath:"id"}
    })
  const audio = ctx.audioRef.current
  ctx.books  = await ctx.db.getAll('books')

  const storage = localStorage.getItem("play_state")
    if(!storage) return

  const storage_book = JSON.parse(storage);
    if(!storage_book) return

    const blob = await ctx.db.get('audios',storage_book.bookId)
    if(blob){
      ctx.audioRef.current.src = URL.createObjectURL(blob.audio)
    }
    const book = ctx.books.find((book)=>book.id == storage_book.bookId)
    if(!book)return
    ctx.book = book
    if(storage_book.index==undefined){
      ctx.book.current_subtitle_index = 0
      return
    }
    ctx.book.current_subtitle_index = storage_book.index
    if(storage_book.time){
      audio.currentTime = storage_book.time
    }
}

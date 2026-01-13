import {useState} from 'react'
export default function DeleteConfirm({ctx}){
  const delete_id = ctx.delete_book.id
  const [value,setValur] = useState('')
  const handleChange = (e)=>{
    setValur(e.target.value)
  }
  const handleSubmit = async ()=>{
    if(value == delete_id){
      ctx.books = ctx.books.filter((book)=>book.id !== delete_id)
      await ctx.db.clear('books',delete_id)
      await ctx.db.clear('audios',delete_id)
      ctx.delete_book = null
      ctx.refresh()
    }
  }
  const cancelSubmit = ()=>{
    ctx.delete_book = null
    ctx.refresh()
  }
  return(
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-6">
  <div className="bg-white rounded-2xl shadow-2xl p-4 w-full max-w-xs sm:max-w-sm flex flex-col gap-3 text-gray-800">

    <div className="text-center text-base font-semibold text-gray-700">
      本书的 ID 是：
      <span className="text-purple-600 font-mono">{ctx.delete_book.id}</span>
    </div>

    <p className="text-center text-gray-600 text-sm">
      如果确定要删除，请输入该 ID：
    </p>

    <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3 mt-2">
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="请输入上方 ID 确认"
        className="border border-gray-300 rounded-lg px-3 py-2 text-center text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
      />

      <div className="flex justify-end gap-2 mt-2">
        <button
          type="button"
          onClick={cancelSubmit}
          className="px-3 py-1.5 bg-gray-300 hover:bg-gray-400 rounded-lg text-gray-800 text-sm transition"
        >
          取消
        </button>

        <button
          type="button"
          onClick={handleSubmit}
          className={`px-3 py-1.5 rounded-lg text-white font-semibold text-sm transition ${
            value.trim() === String(ctx.delete_book.id)
              ? "bg-red-600 hover:bg-red-700 cursor-pointer"
              : "bg-gray-400 cursor-not-allowed"
          }`}
          disabled={value.trim() !== String(ctx.delete_book.id)}
        >
          删除
        </button>
      </div>
    </form>
  </div>
</div>

  )
}

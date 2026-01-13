import IDB from './indexedDB'
export default function initDB(ctx){
    ctx.db = new IDB('library', 1, {
    'books': { keyPath: 'id' },
    'audios': { keyPath: 'id' }
  })
}

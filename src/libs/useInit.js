import {useEffect} from 'react'
//import useRouter from './useRouter'
import useReducer from './useReducer'
import reducer from './reducer'

export default function useInit(){
  const ctx = useReducer(reducer,{
    audioRef:{current:null},
    books:null,
    book:null,
    delete_book:null,
    play_mod:'all',

  })
  useEffect(()=>{
    ctx.dispatch({type:'load_books'})
  },[])

  return ctx
}

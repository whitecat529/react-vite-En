import {useState} from 'react'
export default function useReducer(reducer,init){
  const [ctx] = useState(init?init:{})
  const [a,setA] = useState(false)
  ctx.refresh = ()=>setA(a=>!a)
  ctx.dispatch = async function (action){
    await reducer(ctx,action)
    ctx.refresh()
  }
  ctx._dispatch = async function (action){
    await reducer(ctx,action)
  }

  return ctx
}

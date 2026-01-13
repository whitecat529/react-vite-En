import React, {useEffect} from 'react'
import Routes from './components/Routes'
import useInit from './libs/useInit'

export default function App(){
  const ctx = useInit()
  return(
    <div>
      <audio ref={ctx.audioRef} hidden controls
      onTimeUpdate={()=>{
        ctx._dispatch({type:'time_update'})
      }}
      />
        {
          <Routes {...{ctx}} />
        }
    </div>
  )
}

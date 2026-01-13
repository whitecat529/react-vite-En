import Book from '../pages/book.jsx'
import Home from '../pages/home.jsx'
import Line from '../pages/line.jsx'
import useRouter from '../libs/useRouter'

export default function Routes({ctx}){
  useRouter(ctx)
  const comps = {
    '/': <Home {...{ctx}} />,
    '/book': <Book {...{ctx}} />,
    '/line' : <Line {...{ctx}} />
  }
  const Com = comps[ctx.path]
  return Com
}

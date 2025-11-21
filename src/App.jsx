import { useDispatch, useSelector } from 'react-redux'
import { increment } from './slices/CartSlice'

function App() {
  const count = useSelector((state) => state.cart.value)
  const dispatch = useDispatch()
  return (
    <>
      <div>
        <h1>Mini Cart App</h1>
        <p>{count}</p>
        <button
          className="px-4 py-2 tracking-widest bg-white/10 rounded-2xl"
          onClick={() => dispatch(increment())}
        >
          add +1
        </button>
      </div>
    </>
  )
}

export default App

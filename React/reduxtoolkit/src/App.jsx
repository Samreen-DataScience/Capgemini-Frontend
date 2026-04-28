import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment, decrement, reset } from './Slice'

const App = () => {
  let count = useSelector((state) => {
    return state.counter.count
  })
  let dispatch = useDispatch()

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  )
}

export default App

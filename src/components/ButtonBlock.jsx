import { useState } from 'react'

function buttonBlock() {
  const [count, setCount] = useState(0);
const increaseValue = ()  => setCount(( count ) => count + 1);

  return (
    <>
      <button onClick={increaseValue} >
        Click me
        </button>
      <div>
        Count is : {count}
        </div>
    </>
  )
}

export default buttonBlock

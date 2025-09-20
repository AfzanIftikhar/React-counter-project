import { useState } from 'react'
import './App.css'

function App() {

  let [counter, setCounter] = useState(0)

  const addValue = () => {


    if(counter < 20){

      setCounter(counter + 1)
    }
    else{
      setCounter(20)
    }

  }


const removeValue = () => {

  if(counter > 0){

    setCounter(counter - 1)
  }
  else{
    setCounter(0)
  }
}




  return (
    <>
        
        <h1>Learning React</h1>
        <p>your current value is: {counter}</p>

        <button
          onClick={addValue} 
          >
          Add Value</button>

          <br/>
          <br/>

        <button
        onClick={removeValue}
        >Remove Value</button>

    </>
  )
}

export default App

import React, { useState } from 'react';
function ButtonFunction() {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1); // Updates the 'count' state
    };
    const decrement = () =>{
        if(count == 0){
            alert("Cannot decrement! ");
        }
        else{
            setCount(count-1);
        }
    }
    const reset = () =>{
        setCount(0);
    }
    
    return (
        <div className='count function'>
          <h1 id='name'>{count}</h1>
          <button onClick={increment} className='btn in'>INCREMENT</button>
          <button onClick={decrement} className='btn de' disabled={count === 0}>DECREMENT</button>
          <button onClick={reset} className='btn re'>RESET</button>
          <h1 className='read'>Using Functional Component</h1>
        </div>
    );
}

{/*}            <button onClick={()=> this.increment()} className="btn">INCREMENT</button>
            <button onClick={()=> this.decrement()} className="btn">DECREMENT</button>
            <button onClick={()=> this.reset()}className="btn">RESET</button>
        <increment/>
        </div>*/}
    
{/*function increment(){
    return(
        <div>
            <h1>Komal</h1>
        </div>
    )*/}

export default ButtonFunction;
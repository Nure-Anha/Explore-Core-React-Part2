
import './App.css'
import Batsman from './BatsMan';
import Counter from './Counter';

function App() {
  
function handleClick() {
  alert('I am Clicked.') ;
}

const handleClick3 = () => {  // most used
  alert('Clicked 3') ;
}

const handleAdds = (num) => {
    const newNum = num + 5 ;
    alert(newNum) ;
}
  return (
    <>
     
      <h3>Vite + React</h3>
      <Counter></Counter>
      <Batsman></Batsman> <br/> <br />


      {/* <button onClick="handleClick()">Click Me</button>  Normal html e evabe click-handler add kortam */}

      <button onClick={handleClick}>Click Me</button>  {/* react e avabe add hy */}


      <button onClick={function handleClick2 () {
        alert("I am anha ! ")
      }}>Click Me</button>  {/* avabe function directly  add kora jy */}

      <button onClick={handleClick3}>Click Me 3</button>


      <button onClick={() => {
          alert("I am 4 btn")} } > Clicke me 4</button>  {/* directly Arrow Function  used */}

     {/* <button onClick={handleAdds(5)}>Click add 5</button>  click korar agei alrt dye dey so evabe kora jabena   */}

     <button onClick={() => handleAdds(10)}>Click add 15</button>  {/** arrow function dye wrap kore dte hy parameter pass korte hole direct korte gele previous ussue cearte hy */}
      
    </>
  )
}

export default App

import { useState } from "react"

 export default function Batsman() {

    const [runs, setRuns] = useState(0) ; // 0 hlo initial value eta dtei hbe else undefined dekhabe
    const [six, setSix] = useState(0) ;

    const handleSingle = () => {
        const updatedRun = runs+1 ;
        setRuns(updatedRun) ;
    }
    const handleFour = () => {
        const updatedRun = runs+4 ;
        setRuns(updatedRun) ;
    }
    const handleSix = () => {
        const updatedRun = runs+6 ;
        const updateSix = six+1 ;
        setSix(updateSix) ;
        setRuns(updatedRun) ;
    }
    return(
        <div>
            <h3>Player: Bangla Batsman</h3>
            <p>Six number : {six} </p>

            {
                runs > 50 && <p>You Score: 50 </p>
            }


            <h4>Score:{runs} </h4>

            <button onClick={handleSingle}>single</button>
            <button onClick={handleFour}>four</button>
            <button onClick={handleSix}>six</button>
        </div>
        
    )
 }
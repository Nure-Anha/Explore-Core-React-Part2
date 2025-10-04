import { useState } from "react"

export default function Counter() {
    const [count,setCount] = useState(0) ;// 0 hlo initial value eta dtei hbe else undefined dekhabe
    const handleAddBtn = () => {
        // setCount(5) // setCount e ja e man dbo ta mainly Count er maan hisgebe set hbe
        const newCount = count + 1 ;
        setCount(newCount) ;
    }

    const counterStyle = {
        border: '2px solid yellow'
    }
    return(
        <div style={counterStyle}>
            <h3>Count:{count} </h3>
            <button onClick={handleAddBtn}>Add</button>
        </div>
    )
}
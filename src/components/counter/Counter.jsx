import React, { useState} from "react"
const Counter = ({tambah, kurang}) => {
    const [count,setCount] = useState(0)
    return (
        <div>
            <p>{count}</p>
            <button
             onClick={() => setCount(count - 1)}
              style={{background: "red", color: "white"}}>{kurang}</button>
            <button
            onClick={() => setCount(count + 1)}
             style={{background: "green", color: "white"}}>{tambah}</button>
        </div>
    )
}

export default Counter;
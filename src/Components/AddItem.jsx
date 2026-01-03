import { useState } from "react";
import {todoContext} from "../Context/TodoContext"

const AddItem = () => {
    const [input, setInput] = useState();
    const {addItem} = todoContext();

    const addition = () =>{
        addItem(input);
        setInput("");
    }

    return(
        <div>
            <input type="text" value={input} placeholder="type here" onChange={(e)=>setInput(e.target.value)} />
            <button onClick={()=> addition()}>Click</button>
        </div>
    )
}

export default AddItem
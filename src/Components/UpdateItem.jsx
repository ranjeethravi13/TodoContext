
import {todoContext} from "../Context/TodoContext";

const UpdateItem = () => {
    const {items,updateItem} = todoContext();

    return(
        <div>
            <ul>
                {items.map(data=>{
                    <li key={data.id}>{items.name}
                    <button onClick={()=> updateItem(data.id)} >data.completed?"true";"false"</button>
                    </li>
                })}
          
          </ul>

        </div>
    )
}

export default UpdateItem
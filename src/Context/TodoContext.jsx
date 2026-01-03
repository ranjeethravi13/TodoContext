import { createContext,useContext,useState} from "react"

const TodoContext = createContext();
export const todoContext = ()=> useContext(TodoContext);
export const TodoProvider = ({children}) => {
const [items, setItems] = useState([""]);

const addItem = (input) => {
    const newItems = {
        name:{input},
        id: Date.now(),
        completed: false
    }

    setItems(prev => [...prev, newItems]);
}

const updateItem = (id) =>{
    setItems(prev=> prev.map(data=>{
        data.id === id ? {...data,completed:data.completed}: data
    }))
}

const deletedItem = (id) =>{
    setItems(prev => prev.filter(data => data.id !== id));
}

return(
    <TodoContext.Provider value={{items,setItems,addItem,updateItem,deletedItem}}>
        {children}
    </TodoContext.Provider>
)

}


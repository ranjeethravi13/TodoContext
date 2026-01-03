import AddItem from "./AddItem"
import UpdateItem from "./UpdateItem"
import DeleteItem from "./DeleteItem"

const Parent = () => {
    return(
        <div>
    {<AddItem />}
    <UpdateItem />
    <DeleteItem />
    </div>
    )
}

export default Parent

import { todoContext } from "../Context/TodoContext";

const DeleteItem = () => {
  const { items, deletedItem } = todoContext();

  return (
    <div>
      <h3>Delete Items</h3>
      <ul>
        {items.map(item => (
          <li key={item.id}>
            {item.name}
            <button onClick={() => deletedItem(item.id)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DeleteItem;
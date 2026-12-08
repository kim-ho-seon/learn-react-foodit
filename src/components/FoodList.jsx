import FoodListItem from './FoodListItem';

function FoodList({ items, onDelete }) {
  return (
    <ul>
      {items.map((item)=>(
        <li key={item.id}>
          <FoodListItem item={item} onDelete={onDelete}/>
        </li>
      ))}
    </ul>
  )
}

export default FoodList;

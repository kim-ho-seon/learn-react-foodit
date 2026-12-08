import FoodListItem from './FoodListItem';

function FoodList({ items }) {
  return (
    <ul>
      {items.map((item)=>(
        <li key={item.id}>
          <FoodListItem item={item}/>
        </li>
      ))}
    </ul>
  )
}

export default FoodList;

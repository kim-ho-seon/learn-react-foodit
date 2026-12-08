import { useState } from 'react';
import FoodList from './components/FoodList';
import items from './mock.json';

function App() {
  const [order, setOrder] = useState('createdAt')
  const sortedItems = items.sort((a,b)=>b[order]-a[order])
  const handleLatestClick = () => setOrder('createdAt');
  const handleCalorieClick = () => setOrder('calorie');
  return (
    <div>
      <div>
        <button onClick={handleLatestClick}>최신순</button>
        <button onClick={handleCalorieClick}>칼로리순</button>
      </div>
    
      
      <FoodList items={sortedItems} />
    </div>
  );
}

export default App;

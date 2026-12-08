import { useState } from 'react';
import FoodList from './components/FoodList';
import items from './mock.json';

function App() {
  const [order, setOrder] = useState('createdAt')
  const [keyword, setKeyword] = useState('')
  
  const handleLatestClick = () => setOrder('createdAt');
  const handleCalorieClick = () => setOrder('calorie');

  // 검색어에 따라 음식 필터링
  const filteredItems = items.filter(
    (item) =>
      item.title.includes(keyword) ||
      item.content.includes(keyword)
  );

  // 필터링된 음식을 정렬
  const sortedItems = [...filteredItems].sort(
    (a, b) => b[order] - a[order]
  );

  return (
    <div>
      <input type="text" value={keyword} onChange={(e)=>setKeyword(e.target.value)}/>
      <button onClick={handleLatestClick}>최신순</button>
      <button onClick={handleCalorieClick}>칼로리순</button>
      <FoodList items={sortedItems} />
    </div>
  );
}

export default App;

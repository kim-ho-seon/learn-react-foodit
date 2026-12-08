import { useState } from 'react';
import FoodList from './components/FoodList';
import items from './mock.json';

function App() {
  const [order, setOrder] = useState('createdAt')
  const [keyword, setKeyword] = useState('')
  
  const handleLatestClick = () => setOrder('createdAt');
  const handleCalorieClick = () => setOrder('calorie');

  // 검색어로 필터링한 뒤 정렬 기준(order)에 따라 정렬
  // filter가 새 배열을 만들기 때문에 sort가 원본 items를 바꾸지 않음
  const resultItems = items
    // 제목 또는 내용에 검색어가 포함된 음식만
    .filter((item) => item.title.includes(keyword) || item.content.includes(keyword))
    // 최신순 또는 칼로리순으로 내림차순 정렬
    .sort(    (a, b) => b[order] - a[order]);

  const handleKeywordChange = (e) => setKeyword(e.target.value)

  return (
    <div>
      <input type="text" value={keyword} onChange={handleKeywordChange}/>
      <button onClick={handleLatestClick}>최신순</button>
      <button onClick={handleCalorieClick}>칼로리순</button>
      <FoodList items={resultItems} />
    </div>
  );
}

export default App;

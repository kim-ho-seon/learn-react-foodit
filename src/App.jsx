import { useState } from 'react';
import FoodList from './components/FoodList';
import mockItems from './mock.json';
import Modal from './components/Modal';
import CreateFoodForm from './components/CreateFoodForm';

function App() {
  const [items, setItems] = useState(mockItems)
  const [order, setOrder] = useState('createdAt')
  const [keyword, setKeyword] = useState('')
  const [isCreateModalOpen,setIsCreateModalOpen] = useState(false)
  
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

  const handleCreate=(data)=>{
    const now = new Date();
    const newItem = {
      id: items.length+1,
      ...data,
      createdAt: now.valueOf(),
      updatedAt: now.valueOf()
    }
    setItems((prevItems)=>[newItem,...prevItems])
    setIsCreateModalOpen(false)
  }

  const handleUpdate = (id, data)=>{
    const targetIndex = items.findIndex((item)=>item.id === id);
    const now = new Date()
    const newItem = {
      ...items[targetIndex], 
      ...data,
      updatedAt: now.valueOf(),
    };
    const newItems = [
      ...items.slice(0, targetIndex),
      newItem,
      ...items.slice(targetIndex+1),
    ];
    setItems(newItems)
  }

  const handleDelete=(id)=>{
    const nextItems = items.filter((item)=>item.id !== id)
    setItems(nextItems)
  }

  return (
    <div>
      <input type="text" value={keyword} onChange={handleKeywordChange}/>
      <button onClick={handleLatestClick}>최신순</button>
      <button onClick={handleCalorieClick}>칼로리순</button>
      <button onClick={()=>{setIsCreateModalOpen(true)}}>추가하기</button>
      <Modal isOpen={isCreateModalOpen} onClose={()=>setIsCreateModalOpen(false)}>
        <h2>food 추가</h2>
         <CreateFoodForm onSubmit={handleCreate} />
      </Modal>
      <FoodList items={resultItems} onUpdate={handleUpdate} onDelete={handleDelete}/>
    </div>
  );
}

export default App;

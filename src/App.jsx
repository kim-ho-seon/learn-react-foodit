import {useState} from "react";
import FoodList from "./components/FoodList";
import mockItems from "./mock.json";
import Modal from "./components/Modal";
import CreateFoodForm from "./components/CreateFoodForm";
import Button from "./components/Button";
import styles from "./App.module.css";
import Layout from "./components/Layout";
import Input from "./components/Input";
import {LocaleProvider} from "./contexts/LocaleContext";

function App() {
  const [items, setItems] = useState(mockItems);
  const [order, setOrder] = useState("createdAt");
  const [keyword, setKeyword] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  // localeProvider에서 관리
  // const [locale, setLocale] = useState("ko");

  const handleLatestClick = () => setOrder("createdAt");
  const handleCalorieClick = () => setOrder("calorie");

  // 검색어로 필터링한 뒤 정렬 기준(order)에 따라 정렬
  // filter가 새 배열을 만들기 때문에 sort가 원본 items를 바꾸지 않음
  const resultItems = items
    // 제목 또는 내용에 검색어가 포함된 음식만
    .filter((item) => item.title.includes(keyword) || item.content.includes(keyword))
    // 최신순 또는 칼로리순으로 내림차순 정렬
    .sort((a, b) => b[order] - a[order]);

  const handleKeywordChange = (e) => setKeyword(e.target.value);

  const handleCreate = (data) => {
    const now = new Date();
    const newItem = {
      id: items.length + 1,
      ...data,
      createdAt: now.valueOf(),
      updatedAt: now.valueOf(),
    };
    setItems((prevItems) => [newItem, ...prevItems]);
    setIsCreateModalOpen(false);
  };

  const handleUpdate = (id, data) => {
    const targetIndex = items.findIndex((item) => item.id === id);
    const now = new Date();
    const newItem = {
      ...items[targetIndex],
      ...data,
      updatedAt: now.valueOf(),
    };
    const newItems = [...items.slice(0, targetIndex), newItem, ...items.slice(targetIndex + 1)];
    setItems(newItems);
  };

  const handleDelete = (id) => {
    const nextItems = items.filter((item) => item.id !== id);
    setItems(nextItems);
  };

  return (
    <LocaleProvider defaultValue="ko">
      <Layout>
        <div className={styles.header}>
          <Input variant="search" type="text" value={keyword} onChange={handleKeywordChange} placeholder="검색어를 입력해주세요" />
          <div className={styles.buttonContainer}>
            <button className={`${styles.filter} ${order === "createdAt" ? styles.active : ""}`} onClick={handleLatestClick}>
              최신순
            </button>
            <button className={`${styles.filter} ${order === "calorie" ? styles.active : ""}`} onClick={handleCalorieClick}>
              칼로리순
            </button>
            <Button onClick={() => setIsCreateModalOpen(true)}>추가하기</Button>
            <Modal title="칼로리 기록하기" isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)}>
              <CreateFoodForm onSubmit={handleCreate} />
            </Modal>
          </div>
        </div>
        <FoodList items={resultItems} onUpdate={handleUpdate} onDelete={handleDelete} />
      </Layout>
    </LocaleProvider>
  );
}

export default App;

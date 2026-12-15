import {useEffect, useState} from "react";
import FoodList from "./components/FoodList";
import Modal from "./components/Modal";
import FoodForm from "./components/FoodForm";
import Button from "./components/Button";
import styles from "./App.module.css";
import Layout from "./components/Layout";
import Input from "./components/Input";
import useTranslate from "./hooks/useTranslate";
import axios from "./utils/axios";

const LIMIT = 10;

function App() {
  const [items, setItems] = useState([]);
  const [order, setOrder] = useState("createdAt");
  const [keyword, setKeyword] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [cursor, setCursor] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // localeProvider에서 관리
  // const [locale, setLocale] = useState("ko");
  const t = useTranslate();
  const handleLatestClick = () => setOrder("createdAt");
  const handleCalorieClick = () => setOrder("calorie");

  const handleKeywordChange = (e) => setKeyword(e.target.value);

  const handleLoad = async (orderParams, searchParams) => {
    const response = await axios("/foods", {
      params: {
        order: orderParams,
        search: searchParams,
        limit: LIMIT,
      },
    });
    const {foods, paging} = response.data;
    setItems(foods);
    setCursor(paging.nextCursor);
  };

  const handleLoadMore = async () => {
    let data = null;
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios("/foods", {
        params: {
          order,
          search: keyword,
          limit: LIMIT,
          cursor,
        },
      });
      data = response.data;
    } catch (err) {
      console.log(err);
      setError(err);
    } finally {
      setIsLoading(false);
    }
    if (!data) return;
    const {foods, paging} = data;
    setItems((prevItems) => [...prevItems, ...foods]);
    setCursor(paging.nextCursor);
  };
  // filter가 새 배열을 만들기 때문에 sort가 원본 items를 바꾸지 않음
  //const resultItems = items
  // 제목 또는 내용에 검색어가 포함된 음식만
  //.filter((item) => item.title.includes(keyword) || item.content.includes(keyword));
  // 최신순 또는 칼로리순으로 내림차순 정렬
  // .sort((a, b) => b[order] - a[order]);

  const handleCreate = async (data) => {
    // const now = new Date();
    // const newItem = {
    //   id: items.length + 1,
    //   ...data,
    //   createdAt: now.valueOf(),
    //   updatedAt: now.valueOf(),
    // };
    const response = await axios.post("/foods", data);
    const {food} = response.data;
    setItems((prevItems) => [food, ...prevItems]);
    setIsCreateModalOpen(false);
  };

  const handleUpdate = async (id, data) => {
    const response = await axios.patch(`/foods/${id}`, data);
    const {food} = response.data;
    setItems((prevItems) => {
      const targetIndex = prevItems.findIndex((item) => item.id === id);
      return [...prevItems.slice(0, targetIndex), food, ...prevItems.slice(targetIndex + 1)];
    });
  };

  const handleDelete = async (id) => {
    await axios.delete(`/foods/${id}`);
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  useEffect(() => {
    handleLoad(order, keyword);
  }, [order, keyword]);

  return (
    <Layout>
      <div className={styles.header}>
        <Input variant="search" type="text" value={keyword} onChange={handleKeywordChange} placeholder={t("search placeholder")} />
        <div className={styles.buttonContainer}>
          <button className={`${styles.filter} ${order === "createdAt" ? styles.active : ""}`} onClick={handleLatestClick}>
            {t("sort by latest")}
          </button>
          <button className={`${styles.filter} ${order === "calorie" ? styles.active : ""}`} onClick={handleCalorieClick}>
            {t("sort by calories")}
          </button>
          <Button onClick={() => setIsCreateModalOpen(true)}>{t("create button")}</Button>
          <Modal title={t("add calories")} isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)}>
            <FoodForm onSubmit={handleCreate} />
          </Modal>
        </div>
      </div>
      <FoodList items={items} onUpdate={handleUpdate} onDelete={handleDelete} />
      {cursor && (
        <Button disabled={isLoading} onClick={handleLoadMore}>
          더 불러오기
        </Button>
      )}
      {error && <div>오류가 발생했습니다.</div>}
    </Layout>
  );
}

export default App;

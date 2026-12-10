import {useContext, useState} from "react";
import Modal from "./Modal";
import EditFoodForm from "./EditFoodForm";
import Button from "./Button";
import placeholderImage from "../assets/placeholder.png";
import styles from "./FoodList.module.css";
import LocaleContext from "../contexts/LocaleContext";

function FoodListItem({item, onUpdate, onDelete}) {
  const {imgUrl, title, calorie, content} = item;
  const locale = useContext(LocaleContext);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const handleEditFormSubmit = (data) => {
    onUpdate(item.id, data);
    setIsEditModalOpen(false);
  };
  return (
    <div className={styles.foodListItem}>
      <img className={styles.image} src={imgUrl ?? placeholderImage} alt={title} />
      <div className={styles.container}>
        <div className={styles.titleContainer}>
          <span className={styles.title}>{title}</span>
          <span className={styles.calorie}>{calorie}kcal</span>
        </div>
        <div className={styles.content}>{content}</div>
        <div className={styles.footer}>
          <div className={styles.date}>{new Date(item.updatedAt).toLocaleDateString()}</div>
          <div className={styles.buttonContainer}>
            <Button variant="outlinePrimary" onClick={() => setIsEditModalOpen(true)}>
              수정
            </Button>
            <Modal title="칼로리 수정하기" isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)}>
              <EditFoodForm initialValue={item} onSubmit={handleEditFormSubmit} />
            </Modal>
            <Button variant="outlineSecondary" onClick={() => onDelete(item.id)}>
              삭제
            </Button>
          </div>
          <p>현재 언어 : {locale}</p>
        </div>
      </div>
    </div>
  );
}

function FoodList({items, onUpdate, onDelete}) {
  return (
    <ul className={styles.foodList}>
      {items.map((item) => (
        <li key={item.id}>
          <FoodListItem item={item} onUpdate={onUpdate} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
}

export default FoodList;

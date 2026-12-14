import {useEffect, useRef} from "react";
import Button from "./Button";
import styles from "./CreateFoodForm.module.css";
import placeholderImage from "../assets/placeholder.png";
import Input from "./Input";
import Textarea from "./Textarea";
import useTranslate from "../hooks/useTranslate";

export default function CreateFoodForm({onSubmit}) {
  // title input의 실제 DOM 노드에 접근하기 위한 ref
  const inputRef = useRef(null);
  const t = useTranslate();
  // const submit = (formData) => {
  //   const data = Object.fromEntries(formData.entries());
  //   // console.log(data);
  //   onSubmit(data);
  // };
  // 의존성 배열이 []라서 처음 렌더링(마운트)된 직후 한 번만 실행
  // Modal이 닫히면 이 폼도 사라졌다가 열릴 때 다시 마운트되므로, 열 때마다 이름 입력칸에 커서가 감
  useEffect(() => {
    // DOM이 아직 없을 때 focus()를 호출하지 않도록 확인
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);
  return (
    <form className={styles.form} action={onSubmit}>
      <div className={styles.container}>
        <img className={styles.image} src={placeholderImage} alt="image" />
        <div className={styles.inputContainer}>
          <div className={styles.titleContainer}>
            <Input className={styles.title} type="text" name="title" placeholder={t("enter food name placeholder")} ref={inputRef} />
            <Input className={styles.calorie} type="number" name="calorie" placeholder={t("enter calories placeholder")} />
          </div>
          <Textarea className={styles.content} name="content" id="" placeholder={t("enter content placeholder")}></Textarea>
        </div>
      </div>
      <div className={styles.buttonContainer}>
        <Button>{t("submit button")}</Button>
      </div>
    </form>
  );
}

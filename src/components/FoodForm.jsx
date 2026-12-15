import {useEffect, useRef} from "react";
import Button from "./Button";
import Input from "./Input";
import Textarea from "./Textarea";
import styles from "./FoodForm.module.css";
import useTranslate from "../hooks/useTranslate";
import FileInput from "./FileInput";

export default function FoodForm({initialValue = {title: "", imgUrl: "", calorie: "", content: ""}, onSubmit}) {
  const inputRef = useRef(null);
  const t = useTranslate();

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);
  return (
    <form className={styles.form} action={onSubmit}>
      <div className={styles.container}>
        <FileInput name="imgFile" initialPreview={initialValue.imgUrl} />
        <div className={styles.inputContainer}>
          <div className={styles.titleContainer}>
            <Input
              className={styles.title}
              type="text"
              name="title"
              defaultValue={initialValue.title}
              placeholder={t("enter food name placeholder")}
              ref={inputRef}
            />
            <Input
              className={styles.calorie}
              type="number"
              name="calorie"
              defaultValue={initialValue.calorie}
              placeholder={t("enter calories placeholder")}
            />
          </div>
          <Textarea
            className={styles.content}
            name="content"
            defaultValue={initialValue.content}
            placeholder={t("enter content placeholder")}
          ></Textarea>
        </div>
      </div>
      <div className={styles.buttonContainer}>
        <Button>{t("submit button")}</Button>
      </div>
    </form>
  );
}

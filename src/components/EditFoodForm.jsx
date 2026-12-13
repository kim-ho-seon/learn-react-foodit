import {useEffect, useRef} from "react";
import Button from "./Button";
import Input from "./Input";
import Textarea from "./Textarea";
import placeholderImage from "../assets/placeholder.png";
import styles from "./EditFoodForm.module.css";
import useTranslate from "../hooks/useTranslate";

export default function EditFoodForm({initialValue, onSubmit}) {
  const inputRef = useRef(null);
  const t = useTranslate();
  const submit = (formData) => {
    const data = Object.fromEntries(formData.entries());
    // console.log(data);
    onSubmit(data);
  };

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);
  return (
    <form className={styles.form} action={submit}>
      <div className={styles.container}>
        <img className={styles.image} src={placeholderImage} alt="image" />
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

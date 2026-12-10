import {useEffect, useRef} from "react";
import Button from "./Button";
import Input from "./Input";
import Textarea from "./Textarea";
import placeholderImage from "../assets/placeholder.png";
import styles from "./EditFoodForm.module.css";

export default function EditFoodForm({initialValue, onSubmit}) {
  const inputRef = useRef(null);
  const submit = (formData) => {
    const data = Object.fromEntries(formData.entries());
    console.log(data);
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
              placeholder="이름을 입력하세요."
              ref={inputRef}
            />
            <Input className={styles.calorie} type="number" name="calorie" defaultValue={initialValue.calorie} placeholder="KCal." />
          </div>
          <Textarea className={styles.content} name="content" defaultValue={initialValue.content} placeholder="내용을 입력하세요."></Textarea>
        </div>
      </div>
      <div className={styles.buttonContainer}>
        <Button>작성완료</Button>
      </div>
    </form>
  );
}

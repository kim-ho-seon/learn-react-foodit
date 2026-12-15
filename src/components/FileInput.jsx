import {useEffect, useRef, useState} from "react";
import styles from "./FileInput.module.css";
import placeholder from "../assets/placeholder.png";
import closeIcon from "../assets/imgClose.svg";

export default function FileInput({name, initialPreview, className = ""}) {
  const [file, setFile] = useState();
  const [preview, setPreview] = useState(initialPreview);
  const inputRef = useRef();

  const handleChange = (e) => {
    const nextFile = e.target.files[0];
    setFile(nextFile);
  };

  const handleClear = () => {
    setFile(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleClick = () => {
    if (inputRef.current) {
      inputRef.current.click();
    }
  };

  useEffect(() => {
    if (!file) {
      setPreview(initialPreview);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl); // 파일이 바뀌거나 폼이 닫힐 때 이전 미리보기 주소 해제
    };
  }, [file, initialPreview]);
  return (
    <div className={`${styles.container} ${className}`}>
      <input type="file" name={name} onChange={handleChange} ref={inputRef} hidden />
      <img className={styles.preview} onClick={handleClick} src={preview || placeholder} alt={""} />
      {file && (
        <button className={styles.clear} type="button" onClick={handleClear}>
          <img className={styles.icon} src={closeIcon} alt="" />
        </button>
      )}
    </div>
  );
}

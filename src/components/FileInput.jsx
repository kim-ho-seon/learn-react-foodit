import {useEffect, useRef, useState} from "react";
import placeholder from "../assets/placeholder.png";

export default function FileInput({name, initialPreview}) {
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
    <>
      <input type="file" name={name} onChange={handleChange} ref={inputRef} />
      <img src={preview || placeholder} alt={""} />
      {file && (
        <button type="button" onClick={handleClear}>
          X
        </button>
      )}
    </>
  );
}

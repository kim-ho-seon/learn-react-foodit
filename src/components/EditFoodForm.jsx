import { useEffect, useRef } from "react";

export default function EditFoodForm({ initialValue, onSubmit }){
  const inputRef = useRef(null)
  const submit =(formData)=>{
  const data = Object.fromEntries(formData.entries())
  console.log(data)
  onSubmit(data)
  };
 
  useEffect(()=>{
    if(inputRef.current){
      inputRef.current.focus()
    }
  },[])
  return(
    <form action={submit}>
      <input type="text" name="title" defaultValue={initialValue.title} placeholder="이름을 입력하세요." ref={inputRef}/>
      <input type="number" name="calorie" defaultValue={initialValue.calorie} placeholder="KCal."/>
      <textarea name="content" defaultValue={initialValue.content} placeholder="내용을 입력하세요."></textarea>
      <button>작성완료</button>
    </form>
  )
}

import { useEffect, useRef } from "react";

export default function CreateFoodForm({onSubmit}){
  // title input의 실제 DOM 노드에 접근하기 위한 ref
  const inputRef = useRef(null)
  const submit =(formData)=>{
  const data = Object.fromEntries(formData.entries())
  console.log(data)
  onSubmit(data)
  };
  // 의존성 배열이 []라서 처음 렌더링(마운트)된 직후 한 번만 실행
  // Modal이 닫히면 이 폼도 사라졌다가 열릴 때 다시 마운트되므로, 열 때마다 이름 입력칸에 커서가 감
  useEffect(()=>{
    // DOM이 아직 없을 때 focus()를 호출하지 않도록 확인
    if(inputRef.current){
      inputRef.current.focus()
    }
  },[])
  return(
    <form action={submit}>
      <input type="text" name="title" placeholder="이름을 입력하세요." ref={inputRef}/>
      <input type="number" name="calorie" placeholder="KCal."/>
      <textarea name="content" id="" placeholder="내용을 입력하세요."></textarea>
      <button>작성완료</button>
    </form>
  )
}

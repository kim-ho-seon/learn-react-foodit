export default function CreateFoodForm({onSubmit}){
    const submit =(formData)=>{
    const data = Object.fromEntries(formData.entries())
    console.log(data)
    onSubmit(data)
  };
  return(
    <form action={submit}>
      <input type="text" name="title" placeholder="이름을 입력하세요."/>
      <input type="number" name="calorie" placeholder="KCal."/>
      <textarea name="content" id="" placeholder="내용을 입력하세요."></textarea>
      <button>작성완료</button>
    </form>  
  )
}
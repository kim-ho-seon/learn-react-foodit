import placeholder from "../assets/placeholder.png";

export default function FileInput({name}) {
  return (
    <>
      <input type="file" name={name} />
      <img src={placeholder} alt={""} />
    </>
  );
}

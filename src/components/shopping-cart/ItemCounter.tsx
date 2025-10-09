import { useState } from "react";


interface Props {
  productItem: string;
  quantity?: number 
}

export const ItemCounter = ({productItem , quantity = 1} : Props) => {


const [count, setCount] = useState(quantity) 


const handleAdd =() =>{
  setCount( count + 1)
}
const handleSubstract  =() =>{
    setCount( count -1)

}  
  return (
    <section
    style={{
      display:"flex",
      alignItems:"center",
      gap:10
    }}
    >
      <span
      style={{
        width:150
      }}>{productItem}</span>
      <button
     onClick={handleAdd}
      >+ 1</button>
      <span>{count}</span>
      <button onClick={handleSubstract}>
      -1
      </button>


      </section>
  )
}

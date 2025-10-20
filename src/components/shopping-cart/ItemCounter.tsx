import { useState } from "react";
import './ItemCounter.css'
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
  
  if (count === 1 ) return
    setCount( count -1)

} 

  return (
    
    <section
    className="sectiongap"
    >
      <span
      className="item-text"
      style={{
        color: count <= 1 ? "red" : "black"
      }}
      >{productItem}</span>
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

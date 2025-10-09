interface Props {
  productItem: string;
  quantity?: number 
}


export const ItemCounter = ({productItem , quantity} : Props) => {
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
      <button>+1</button>
      <span>{quantity}</span>
      <button>-1</button>


      </section>
  )
}

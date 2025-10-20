import { ItemCounter } from "./shopping-cart/ItemCounter";

interface IteamInCart{
    productName : string,
    quantity: number
}

const itemsInCart : IteamInCart[] =[
    {productName: 'Play 2' , quantity :5},
    {productName: 'Play 3' , quantity :5},
    {productName: 'Play 4' , quantity :5},
    {productName: 'Play 5' , quantity :5},
    {productName: 'Play 56' , quantity :5},



]

export function FirstStepsApp() {
    return (
        <> 
        <h1>Carrito de compras</h1>

        {/* <ItemCounter productItem="Nintendo 2" quantity={6}/>
        <ItemCounter productItem="Play 2" quantity={2}/>
        <ItemCounter productItem= "Super Smash" quantity={4}/> */}
        <div className="container" style={{display:"flex",flexDirection:"column", justifyContent:"space-evenly", alignContent:"center",gap:30}}>

       
        {
            itemsInCart.map(({productName , quantity}) => (
                <ItemCounter key={productName} productItem={productName} quantity={quantity} />
            ))
        }
 </div>
       
        </>
    )
}
import { ItemCounter } from "./shopping-cart/ItemCounter";

export function FirstStepsApp() {
    return (
        <> 
        <h1>Carrito de compras</h1>

        <ItemCounter productItem="Nintendo 2" quantity={6}/>
        <ItemCounter productItem="Play 2" quantity={2}/>
        <ItemCounter productItem= "Super Smash" quantity={4}/>

       
        </>
    )
}
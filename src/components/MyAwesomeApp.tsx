import type { CSSProperties } from "react";

const firstName= 'Ismael';
const lastName = 'Lajud';

const favoriteGame = ['ElderRing', 'Lol', 'Peak']

const isActive = true

const address= {
    zipCode :"123",
    city:"Almeria"
}

const myStyles: CSSProperties = {
background: isActive ? "red" : "white",
color: "blue"
}

export function MyAwesomeApp() {
    return (
        <>
        <h1 data-testid ="first-title">{firstName}</h1>
        <h3>{lastName}</h3>

        <p>{favoriteGame.join(' , ')}</p>
        <p style={myStyles}>{JSON.stringify(address)}</p>
        <p>{isActive ? ' Activo' : ' Desactivo'}</p>
        
        </>
    )
}
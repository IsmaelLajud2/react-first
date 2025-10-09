const firstName= 'Ismael';
const lastName = 'Lajud';

const favoriteGame = ['ElderRing', 'Lol', 'Peak']

const isActive = false

const address= {
    zipCode :"123",
    city:"Almeria"
}

export function MyAwesomeApp() {
    return (
        <>
        <h1>{firstName}</h1>
        <h3>{lastName}</h3>

        <p>{favoriteGame.join(' , ')}</p>
        <p>{JSON.stringify(address)}</p>
        <p>{isActive ? ' Activo' : ' Desactivo'}</p>
        
        </>
    )
}
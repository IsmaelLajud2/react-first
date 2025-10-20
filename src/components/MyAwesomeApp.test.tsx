import { describe, expect, test } from "vitest";
import {render, screen} from "@testing-library/react"
import { MyAwesomeApp } from "./MyAwesomeApp";

describe('My MyAwesomeApp' , () =>{
    test('should render firstName and lastName',  () => { 
        const {container} = render(<MyAwesomeApp/>)

            // screen.debug()

            const h1 = container.querySelector("h1")
            const h3 = container.querySelector("h3")
            
            
            expect(h1?.innerHTML).toBe("Ismael")
            expect(h3?.innerHTML).toBe("Lajud")
        
    
     })

     test('should render firstName and lastName --screen',  () => { 
       render(<MyAwesomeApp/>)

            screen.debug()
        const h1 = screen.getByTestId('first-title')
          
        expect(h1.innerHTML).toContain("Ismael")
    
     })
})
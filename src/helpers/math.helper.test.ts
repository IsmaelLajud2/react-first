import { describe, expect, test} from 'vitest'
import { add, multiply, substract } from './math.helper'

describe('add' , () =>{
test('should add number', () =>{
    
 const result = add(1 , 3)

 console.log({result})

expect(result).toBe(4)

    })
})

describe('substract' , () =>{
test('should substract number', () =>{
    
 const result = substract(3 , 1)

 console.log({result})

expect(result).toBe(2)

    })
})

describe('multiply' , () =>{
test('should substract number', () =>{
   
  const a = 3;
  const b = 4  
 const result = multiply(a , b)

 console.log({result})

expect(result).toBe(a * b)

    })
})



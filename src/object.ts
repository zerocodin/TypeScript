const chai = {
    name:'Hot chai',
    price:20,
    isCold:false,
}

// {
//     name:string;
//     price:number;
//     isCold:boolean
// }

let coffee:{
    name:string;
    price:number;
    isHot:boolean
}

coffee={
    name:'Cold coffee',
    price:120,
    isHot:false
}

type Coffee ={
    name:string;
    price:number;
    ingredients:string[];
}

const coldCoffee:Coffee = {
    name:'cold coffee',
    price:120,
    ingredients:['ice', 'coffee bean']
}

type Cup = {size:string}

let smallCup:Cup={size:'200ml'}
let bigCup = {size:'500ml', material:'steel'}

smallCup = bigCup

type Brew = {brewTime:number}

const tea = {brewTime:5, leaves:'Bangladeshi'}
const coffeeBrew:Brew = tea

type User = {
    username:string;
    password:string
}

const u:User = {
    username:'coffee123',
    password:'123'
}

type Item = {name:string, quantity:number}
type Address = {street:string, pin:number}

type Order ={
    id:string;
    items:Item[];
    address:Address
}

type Chai = {
    name:string;
    price:number;
    isHot:boolean
}

const updateChai = (updates:Partial<Chai>)=>{
    console.log('updating chai with ', updates);
}

updateChai({price:25})
updateChai({isHot:false})
updateChai({})

type CoffeeOrder = {
    name?:string;
    quantity?:number
}

const placeOrder = (order:Required<CoffeeOrder>)=>{
    console.log(order);
}

placeOrder({
    name:'Cold Coffee',
    quantity:5
})

type Coffeee = {
    name:string;
    price:number;
    isHot:boolean;
    ingrediants:string[]
}

type BasicCoffeeInfo = Pick<Coffeee, 'name'|'price'>

const coffeeInfo:BasicCoffeeInfo = {
    name:'Cold coffee',
    price:120
}

type newCoffee = {
    name:string;
    price:number;
    isHot:boolean;
    secretIngrediants:string
}

type PublicCoffee = Omit<Coffeee, 'secretIngrediants'>
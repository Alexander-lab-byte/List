import { collectRoutesUsingEdgeRuntime } from "next/dist/build/utils";
import { Foodc } from "./_components/foodc";

const foods = [
  { name: "Бууз:", price: 1200 },
  { name: "Хуушуур:", price: 1500 },
  { name: "Цуйван:", price: 8000 },
  { name: "Боодог:", price: 25000 },
];


export default function Home() {
  return (
    <div>


      <div>ANARIIN NERIIN HOOL MENU </div>
     {foods.map((food,index)=>{
      return ( 
        < Foodc key={index} name={food.name} price={food.price}/>
      )

     })
     }
    </div>


  );
}

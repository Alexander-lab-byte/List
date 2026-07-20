import { Jimmy } from "../_components/jimmy";

const courses = [
  { name: "React Fundamentals", price: 450000, discount: true, seatsLeft: 2 },
  { name: "Next.js Mastery", price: 600000, discount: false, seatsLeft: 8 },
  { name: "TypeScript Deep Dive", price: 500000, discount: true, seatsLeft: 0 },
  { name: "Cloudflare Workers", price: 550000, discount: false, seatsLeft: 1 },
];
export default function seatt(){
    return (
        <div>
            {courses.map((se, index) =>{
                return (
                    <Jimmy
                    key={index}
                    name={se.name}
                    price={se.price}
                    seatsLeft={se.seatsLeft}
                    discount={se.discount}
                    />
                )
            })}
        </div>
    )
}

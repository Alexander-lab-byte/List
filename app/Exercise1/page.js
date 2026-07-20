import { Scoress } from "../_components/score";

const students = [
  { name: "Батаа", score: 78 },
  { name: "Сараа", score: 55 },
  { name: "Нараа", score: 92 },
  { name: "Тэмүүлэн", score: 43 },
  { name: "Оюунаа", score: 60 },
];

export default function GG() {
  return (
    <div>
      <div>Domboo suragcid</div>
      {students.map((student, index) => {
        return (
          <Scoress 
            key={index} 
            name={student.name} 
            score={student.score} 
          />
        )
      })}
    </div>
  );
}

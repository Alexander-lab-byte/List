export const Scoress = ({ name, score }) => {
    return (
        <div>
           <div>{name} {score}</div> 
           <div>{score > 60 ? "Tentsen" : "Tentseegui"}</div>
        </div>
    );
};

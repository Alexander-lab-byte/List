export const Foodc = (props) => {
    return (
        <div>
           <div>{props.name} {props.price}</div> 
           <div>{props.price >20000 ? "paa yamr unteiyn" : "uuwaw yamr hymdhiin"}</div>
        </div>
    )
}
export default function Substraction(props){
    let n1 = parseInt(props.num1);
    let n2 = parseInt(props.num2);

    let Substract =0;
    Substract = n1-n2;
    return(
        <>
        <h1>{Substract}</h1>
        </>
    )
}
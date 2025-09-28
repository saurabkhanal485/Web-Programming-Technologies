export default function Addition(props){
    let n1 = parseInt(props.num1);
    let n2 = parseInt(props.num2);

    let add =0;
    add = n1+n2;
    return(
        <>
        <h1>{add}</h1>
        </>
    )
}
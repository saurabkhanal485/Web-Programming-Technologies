import React from "react";
class Counter extends React.Component  {
    constructor(props){
        super(props);
    }
render(){
    return(
        <>

        <h3>Count: {this.props.value}</h3>
        


        <button onClick={this.props.onClick1}>Increase Count</button>
         <button onClick={this.props.onClick2}>Decrease Count</button>
       
        </>
    )
}
}

export default Counter;


class Counter extends React.Component {
    constructor(props) {
        super(props);
    }
}
render () {
    return (
        <>
        <h3>{this.props.value}</h3>

        <button onClick={this.props.onClick1}> Increase</button>
        <button onClick={this.props.onClick2}>Decrease</button>
        </>
    )
}
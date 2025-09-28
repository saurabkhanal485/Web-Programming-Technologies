import React from 'react';

class Test extends React.Component {
    constructor(props){
        super(props);
        this.state = { hello : "World!" };
        this.changeState = this.changeState.bind(this); 
        console.log("Constructor: Component initialized");
    }

    
    componentDidMount(){
        console.log("componentDidMount(): Component mounted to the DOM");
    }

    changeState(){
        this.setState({ hello : "BYE" });
    }

    shouldComponentUpdate(nextProps, nextState){
        console.log("shouldComponentUpdate(): Checking if component should re-render");
        
    }

    
    componentDidUpdate(){
        console.log("componentDidUpdate(): Component has re-rendered");
    }

    render(){
        console.log("Render: Rendering the component");
        return (
            <div>
                <h1>SaurabhKhanna.org, Hello { this.state.hello }</h1>
                <h2>
                    <a onClick={this.changeState}>Press Here!</a>
                </h2>
            </div>
        );
    }
}

export default Test;
import React, { Component } from "react";
class Employee extends Component{
    constructor(props){
        super(props);
        this.state = {
            /*name:this.props.name*/
            name:0
        };
    }
    increment(){
        this.setState({    name:this.state.name+1     });
    }
    decrement(){
        /*this.setState({     name:this.state.name-1      });*/
        if(this.state.name ===  0){
            alert("Cannot decrement!")
        }
        else{
            this.setState({   name:this.state.name-1  });
        }
    }
    reset(){
        this.setState({name:0});
    }
    render(){
        return(
            <div className="count class">
                {/*<h1>Hello employee</h1>*/}
                <h1 id="name">{this.state.name}</h1>
                <button onClick={()=> this.increment()} className="btn in">INCREMENT</button>
                <button onClick={()=> this.decrement()} className="btn de" disabled={this.state.name === 0}>DECREMENT</button>
                <button onClick={()=> this.reset()}className="btn re">RESET</button>
                <h1 className="read">Using Class Component</h1>
            </div>
        )
    }
}
export default Employee; 
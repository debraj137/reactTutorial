import { Component } from "react";

class ClassBasedComponent extends Component{
    state = {
        showText : false,
        changeColor: false
    }

    handleClick = ()=>{
        console.log('butotn clicked');

        this.setState({
            showText : !this.state.showText,
            changeColor: !this.setState.changeColor
        })
    }
    render(){
        console.log(this.state)
        return (
            <div>
                {this.state.showText ? <h3 style={{color: this.state.changeColor?'red':'black'}}>Class Based Component</h3> : null}
                
                <button onClick={this.handleClick}>Toggle Text</button>
            </div>
        )
    }
}

export default ClassBasedComponent
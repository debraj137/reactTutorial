import { Component } from "react";

class ClassBasedComponent extends Component{
    state = {
        showText : false,
        changeColor: false,
        count: 0
    }

    handleClick = ()=>{
        console.log('butotn clicked');

        this.setState({
            showText : !this.state.showText,
            changeColor: !this.setState.changeColor
        })
    };

    //componentDidMount
    //componentDidUpdate
    //componentWillUnmount
    componentDidMount(){
        console.log('this is called first time on page load');
        this.setState({
            showText: !this.state.showText,
            changeColor: !this.state.changeColor
        })
    }

    handleCount=()=>{
        this.setState({
            ...this.state,
            count: this.state.count + 1
        })
    }

    componentDidUpdate(prevState){
        console.log(`previous state ${prevState} current state ${this.state}`)
    }

    componentWillUnmount(){
        console.log('component is getting unmounted');
        
    }
    render(){
        // console.log(this.state)
        return (
            <div>
                {this.state.showText ? <h3 style={{color: this.state.changeColor?'red':'black'}}>Class Based Component</h3> : null}
                
                <button onClick={this.handleClick}>Toggle Text</button>
                <button onClick={this.handleCount}>Increase Count Value</button>
                <h3>Count is {this.state.count}</h3>
            </div>
        )
    }
}

export default ClassBasedComponent
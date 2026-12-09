import React, { Component } from 'react'
import './TaskFour.css'

export default class TaskFour extends Component {
    constructor(props){
        super(props)
        this.state={
            count:0
        }
    }
    handleIncrement=()=>{
        this.setState({count:this.state.count+1})
    }
    handleDecrement=()=>{
        if (this.state.count>0){
        this.setState({count:this.state.count-1})
        }
    }
    handleReset=()=>{
        this.setState({count:0})
    }
  render() {
    return (
        <div className="counter-page">
            <div className="counter-card">

                <h2 className="task-title">
                    STATE TASK USING<br />CLASS COMPONENT
                </h2>

                <h2 className="app-title">Counter Application</h2>

                <p className="count-label">Current Count</p>

                <h1 className="count">{this.state.count}</h1>

                <button className="increment" onClick={this.handleIncrement}>
                    + Increment
                </button>

                <button className="decrement" onClick={this.handleDecrement}>
                    - Decrement
                </button>

                <button className="reset" onClick={this.handleReset}>
                    Reset
                </button>

            </div>
        </div>
    )
}
}

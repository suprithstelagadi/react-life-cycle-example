import React from 'react';


class LifeCycle extends React.Component{
constructor(props){
super(props);
this.state={count:0};
console.log("initialisation");
}

componentDidMount(){
  console.log(" mounted")
}

componentDidUpdate(prevProps,prevState){
  console.log(" updated");

}

componentWillUnmount(){
  console.log("unmounted");
}

render(){
  return(
    <div>
      <p>count is {this.state.count}</p>
      <button onClick={()=>this.setState({count:this.state.count+1})}>click me </button>
    </div>
  );
}
}

export default LifeCycle;

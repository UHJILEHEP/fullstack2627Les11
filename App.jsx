class App extends React.Component{
    render(){
        return (
            <div>
                <Header/>
                <main>
                    <Counter/>
                </main>
                <Footer/>
            </div>
        )
    }
}

class Header extends React.Component{
    render(){
        return <header>Header</header>
    }
}

class Footer extends React.Component{
    style = {
        color: 'red',
        fontSize: '3rem'
    }
    render(){
        return <footer style={this.style}>&copy;Robocode {new Date().getFullYear()}</footer>
    }
}

class Counter extends React.Component{
    constructor(props){
        super(props);
        this.state = {
            count: 0
        }
        this.add = this.add.bind(this);
        this.substract = this.substract.bind(this);
        this.reset = this.reset.bind(this);
    }

    render(){
        return(
            <div>
                <h1>Counter</h1>
                <p>{this.state.count}</p>
                <button onClick={this.add}>+</button>
                <button onClick={this.substract}>-</button>
                <button onClick={this.reset}>0</button>
            </div>
        );
    }

    add = ()=>{
        this.setState((prevState)=>({
            count: prevState.count + 1
        }))
    }

    substract = ()=>{
        this.setState((prevState)=>({
            count: prevState.count - 1
        }))
    }

    reset = ()=>{
        this.setState(()=>({
            count: 0
        }))
    }
}
import Game from "./Game.jsx";
import "./4InARowStyle.css"

function App () {
    return (
            <main className="app">
                <h1 className="app-title"> 4 in a row </h1>
                <Game boardRow={6} boardCol={7}/>
            </main>
        );
} export default App;
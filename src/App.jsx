import Game from "./Game.jsx";
import "./4InARowStyle.css"
import {useState} from "react";
import SetUpScreen from "./SetUpScreen.jsx";
import FeaturesInfo from "./FeaturesInfo.jsx";

function App () {
    const [settings, setSettings] = useState(null)
    const [isPlaying, setIsPlaying] = useState(false)
    const [player1TokenCount,setPlayer1TokenCount] = useState(0)
    const [player2TokenCount, setPlayer2TokenCount]= useState(0)
    const [modal, setModal] = useState(true)

    function handleStart (boardRow,boardCol,player1Colors ,player2Colors) {
        const tempSettings = {boardRow,boardCol,player1Colors,player2Colors};
        setSettings(tempSettings);
        setIsPlaying(true)
    }

    function backToSettings () {
        setIsPlaying(false)
    }

    function tokenCountAdd (player1NewTokens,player2NewTokens) {
        setPlayer1TokenCount(player1TokenCount + player1NewTokens)
        setPlayer2TokenCount(player2TokenCount + player2NewTokens)
    }

    function modalShowFalse () {
        setModal(false)
    }

    return (
            <main className="app">
                <h1 className="app-title"> 4 in a row </h1>
                <button className="help-button" onClick={()=>{setModal(true)}}>
                    ?
                </button>
                {modal && <FeaturesInfo modalShowFalse={modalShowFalse}/>}
                {
                    isPlaying === false
                        ? <SetUpScreen handleStart={handleStart} settings={settings}/>
                        : <Game boardRow={settings.boardRow} boardCol={settings.boardCol}
                                player1Colors={settings.player1Colors} player2Colors={settings.player2Colors}
                                backToSettings={backToSettings} tokenCountAdd={tokenCountAdd}
                                player1TokenCount={player1TokenCount} player2TokenCount={player2TokenCount} />
                }
            </main>
        );
} export default App;

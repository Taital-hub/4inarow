import {useState} from "react";
import ColorPicking from "./ColorPicking.jsx";

function SetUpScreen({handleStart , settings}) {
    const [boardRow, setBoardRow] = useState(settings !== null ? settings.boardRow : 6);
    const [boardCol, setBoardCol] = useState(settings !== null ? settings.boardCol : 7);
    const [player1Color, setPlayer1Color] = useState(settings !== null ? settings.player1Colors : "red");
    const [player2Color, setPlayer2Color] = useState(settings !== null ? settings.player2Colors :"yellow");

    return (
        <form className="setup-screen">
            <h2 className="setup-title">Set up screen</h2>

            <div className="setup-row">
                <div className="setup-field">
                    <label>
                        board Row count:
                        <input value={boardRow}
                               type={"number"} min={4} max={12}
                               onChange={(e)=> setBoardRow(Number(e.target.value))}/>
                    </label>
                </div>

                <div className="setup-field">
                    <label >
                        board Column count:
                        <input value={boardCol}
                               type={"number"} min={4} max={12}
                               onChange={(e)=> setBoardCol(Number(e.target.value))}/>
                    </label>
                </div>
            </div>

            <p className="setup-section-title">
                players 1 colors :
            </p>
            <ColorPicking selectedColor={player1Color} takenColor={player2Color} onPick={setPlayer1Color} />

            <p className="setup-section-title">
                players 2 colors:
            </p>
            <ColorPicking selectedColor={player2Color} takenColor={player1Color} onPick={setPlayer2Color}/>

            <button  type="button" className="btn btn-primary btn-block"
                     disabled={ (boardRow < 4 || boardRow > 12) || (boardCol < 4 || boardCol > 12)
                         || !Number.isInteger(boardRow) || !Number.isInteger(boardCol) }
                     onClick={()=>{handleStart(boardRow,boardCol,player1Color,player2Color)}
            }>
                Start game
            </button>

            <p className="setup-hint">
                the rows and columns must be between 4 and 12
            </p>


        </form>
    )
}export default SetUpScreen

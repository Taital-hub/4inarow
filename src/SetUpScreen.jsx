import {useState} from "react";

function SetUpScreen({handleStart}) {
    const [boardRow, setBoardRow] = useState(6);
    const [boardCol, setBoardCol] = useState(7);
    const [player1Color, setPlayer1Color] = useState("red");
    const [player2Color, setPlayer2Color] = useState("yellow");
    const colors = ["red", "yellow", "green", "orange", "purple", "pink", "cyan"]
    return (
        <form className="setup-screen">
            <h1 className="setup-title">Set up screen</h1>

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
            <div className="color-picker">
                {
                    colors.map((color) => (
                        <button type="button" key={color} className={"color-swatch color-" + color + (color === player1Color ? " is-selected" : "" )}
                                disabled={color === player2Color } onClick={()=>{setPlayer1Color(color)}}>
                        </button>
                    ))
                }
            </div>


            <p className="setup-section-title">
                players 2 colors:
            </p>
            <div className="color-picker">
                {
                    colors.map((color) => (
                        <button type="button" key={color} className={"color-swatch color-" + color + (color === player2Color ? " is-selected" : "" )}
                                disabled={color === player1Color } onClick={()=>{setPlayer2Color(color)}}>
                        </button>
                    ))
                }
            </div>

            <button  type="button" className="btn btn-primary btn-block"
                     disabled={ (boardRow < 4 || boardRow > 12) || (boardCol < 4 || boardCol > 12) }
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

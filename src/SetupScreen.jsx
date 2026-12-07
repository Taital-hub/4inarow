import {useState} from "react";

function SetupScreen() {
    const [boardRow, setboardRow] = useState(0);
    const [boardCol, setboardCol] = useState(0);

    return (
        <form>
            <h1 className="setup-title">Set up screen</h1>
            <label className="setup-row">
                board Row count:
                <input className="setup-field input" value={boardRow}
                       type={"number"}
                       onChange={(e)=> setboardRow(e.target.value)}/>
            </label>
            <label className="setup-row">
                board Column count:
                <input className="setup-field input" value={boardCol}
                       type={"number"}
                       onChange={(e)=> setboardCol(e.target.value)}/>
            </label>
        </form>
    )
}export default SetupScreen
import {useState} from "react";
import {boardFull, createBoard, findLowestEmptyRow, winningCondition} from "./game logic.jsx";
import Board from "./Board.jsx";
import StatusBar from "./StatusBar.jsx";


function Game({boardRow,boardCol}) {

    const [board,setBoard] = useState(createBoard(boardRow,boardCol));
    const [player, setPlayer] = useState(1);
    const [result, setResult] = useState(null)

    function handelClick (columnIndex){
        if(result !== null){
            return;
        }
        const emptyRow = findLowestEmptyRow(board,columnIndex);
        if(emptyRow === -1){
            return;
        }else{
            const tempBoard = [...board];
            const tempRow = [...board[emptyRow]];
            tempBoard[emptyRow] = tempRow;
            tempBoard[emptyRow][columnIndex] = {playerNum: player , isWinning: false};
            if(winningCondition(tempBoard,emptyRow,columnIndex,player)){
                setResult(player)
            }else if (boardFull(tempBoard)){
                setResult(-1)
            }else {
                setPlayer(player === 1 ? 2 : 1)
            }
            setBoard(tempBoard);
        }
    }

    function newGame (){
        setBoard(createBoard(boardRow,boardCol))
        setPlayer(1)
        setResult(null)
    }

    return (
        <div className="game">
            <StatusBar player={player} result={result}/>
            <Board board={board} handelClick={handelClick}/>
            <div className="game-controls">
                <button className="btn btn-secondary" onClick={newGame}> NEW GAME </button>
            </div>
        </div>
    )

} export default Game


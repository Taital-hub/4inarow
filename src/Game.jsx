import {useState} from "react";
import {boardFull, countTokens, createBoard, findLowestEmptyRow, winningCondition} from "./game_logic.jsx";
import Board from "./Board.jsx";
import StatusBar from "./StatusBar.jsx";
import Scoreboard from "./Scoreboard.jsx";

function Game({boardRow,boardCol,player1Colors,player2Colors
                  ,backToSettings ,tokenCountAdd , player1TokenCount ,player2TokenCount}) {

    const [board,setBoard] = useState(createBoard(boardRow,boardCol));
    const [player, setPlayer] = useState(1);
    const [result, setResult] = useState(null)
    const playerColors = [null,player1Colors,player2Colors]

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
                const player1 = countTokens(tempBoard,1)
                const player2 = countTokens(tempBoard,2)
                tokenCountAdd(player1,player2);
                setResult(player)
            }else if (boardFull(tempBoard)){
                const player1 = countTokens(tempBoard,1)
                const player2 = countTokens(tempBoard,2)
                tokenCountAdd(player1,player2);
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
            <StatusBar player={player} result={result} playerColors={playerColors}/>
            <Board board={board} handelClick={handelClick} playerColors={playerColors}/>
            <Scoreboard player={player} playerColors={playerColors}
                        player1TokenCount={player1TokenCount} player2TokenCount={player2TokenCount}/>
            <div className="game-controls">
                <button className="btn btn-secondary" onClick={newGame}> NEW GAME </button>
                <button className="btn btn-secondary" onClick={backToSettings}>BACK TO SETTINGS</button>
            </div>
        </div>
    )

} export default Game


import Column from "./Column.jsx"

function Board({ board , handelClick }) {
    return (
        <div className="board cols-7 rows-6">
            {
                board[0].map((_, columnIndex) => (
                <Column key={columnIndex}  columnIndex={columnIndex} board={board} handelClick = {handelClick} />))
            }
        </div>
    );
} export default Board;


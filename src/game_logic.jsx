export function createBoard(boardRow,boardCol){
    const tempBoard=[];
    for (let i = 0; i < boardRow; i++) {
        const row =[]
        for (let j = 0; j < boardCol; j++) {
            row.push({playerNum: null, isWinning: false})
        }
        tempBoard.push(row)
    }
    return tempBoard
}

export function findLowestEmptyRow (board , columnIndex){
    for (let i = board.length-1 ; i >= 0; i--) {
        if (board[i][columnIndex].playerNum === null){
            return i;
        }
    }
    return -1;
}

export function countInDirection (board, startRow, startColumn, rowStep, columnStep, player){

    let winCount = 0;
    const columnNum = board[0].length
    startRow = startRow + rowStep;
    startColumn = startColumn + columnStep;

    while ( (startRow >= 0 && startRow < board.length)
    && (startColumn >= 0 && startColumn < columnNum )
    && (board[startRow][startColumn].playerNum === player))
    {
        winCount += 1;
        startRow = startRow + rowStep;
        startColumn = startColumn + columnStep;
    }

    return winCount;
}

export function winningCondition (board, startRow, startColumn, player){
    const rightCount = countInDirection(board, startRow, startColumn, 0 , 1, player);
    const leftCount = countInDirection(board, startRow, startColumn, 0 , -1, player);
    const downCount = countInDirection(board, startRow, startColumn, 1 , 0, player);
    const downRightCount = countInDirection(board, startRow, startColumn, 1 , 1, player);
    const upLeftCount = countInDirection(board, startRow, startColumn, -1 , -1, player);
    const downLeftCount = countInDirection(board, startRow, startColumn, 1 , -1, player);
    const upRightCount = countInDirection(board, startRow, startColumn, -1 , 1, player);

    const check1 = leftCount + rightCount + 1
    const check2 = downCount + 1
    const check3 = upLeftCount + downRightCount + 1
    const check4 = upRightCount + downLeftCount + 1

    if (check1 >= 4 || check2 >= 4 || check3 >= 4 || check4 >= 4) {
        return true
    }

    return false;
}

export function boardFull (board){
    for (let i = 0 ; i < board[0].length ; i++) {
        if (board[0][i].playerNum === null){
            return false;
        }
    }
    return true;
}

export function countTokens (board,player){
    let count = 0;
    for (let i = board.length-1; i>=0 ; i--) {
        for (let j = 0; j < board[0].length; j++) {
            if (board[i][j].playerNum === player){
                count+=1;
            }
        }
    }
    return count;
}


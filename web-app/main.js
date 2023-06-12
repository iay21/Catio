import R from "./ramda.js";

/** defining stuff */


// defines the number of rows and columns in the board
const game_rows = 5;
const game_columns = 7;

// let game_state = Catio.empty_board(game_rows, game_columns);

// const update_board = function(){

// };



//////////////
/**doing stuff  */


// passes the css style sheet the value of game-rows and game-columns
// as defined here in main.js
document.documentElement.style.setProperty("--game-rows", game_rows);
document.documentElement.style.setProperty("--game-columns", game_columns);

// creates the game board as defined in index.html
const game_board = document.getElementById("game_board");

// gives the game board the correct number of rows and columns
// as determined by game-rows and game-columns



R.range(0, game_rows).forEach(function (row_index) {
    const tr = document.createElement("tr");

    R.range(0, game_columns).forEach(function (column_index) {
        const td = document.createElement("td");
        // td.tabIndex = 0;
        // td.textContent = `${column_index},${row_index}`;
        tr.append(td);

        td.onclick = function () {
            console.log(`${column_index},${row_index}`);
            // game_state = Catio.ply(column_index, row_index, game_state);
            // update_board();
        };
    });

    game_board.append(tr);

    return game_board
});
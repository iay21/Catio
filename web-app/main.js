import R from "./ramda.js";
import Catio from "./Catio.js";

// create the initial state
const state = Catio.create_state();

// defines the number of rows and columns in the board
const game_rows = 6;
const game_columns = 6;

/** Game Board */
// passes the css style sheet the value of game-rows and game-columns
// as defined here in main.js
document.documentElement.style.setProperty("--game-rows", game_rows);
document.documentElement.style.setProperty("--game-columns", game_columns);

// creates the game board as defined in index.html
const game_board = document.getElementById("game_board");

let board_state = state.board;

R.range(0, game_rows).forEach(function (row_index) {
    const tr = document.createElement("tr");
    game_board.append(tr);

    R.range(0, game_columns).forEach(function (column_index) {
        const td = document.createElement("td");
        td.id = `cat${state.board[column_index][row_index]}`;
        td.tabIndex = 0;
        td.classList.add (td.id);
        td.textContent = td.id;

        td.onclick = function () {
            return
        };
        tr.append(td);
    });
});



/** Tile selector */
// creates the game board as defined in index.html
const tile_selector_sidebar = document.getElementById("tile_selector_sidebar");

const tile_selector_sidebar_rows = 3;
const tile_selector_sidebar_columns = 1;

// /* checks that a tile to play has been selected */
// const is_tile_selected = function (){
//     return selected_tile_slot !== null;
// };`cat${Catio.draw_tile_id()}`

document.documentElement.style.setProperty(
    "--tile-selector-rows", tile_selector_sidebar_rows
    );
document.documentElement.style.setProperty(
    "--tile-selector-columns", tile_selector_sidebar_columns
    );

R.range(0,tile_selector_sidebar_rows).forEach(function(sidebar_index) {
    const tr = document.createElement("tr");
    tr.id = `cat${state.sidebar[sidebar_index]}`;
    tr.textContent = tr.id;
    tr.classList.add (tr.id);
    tile_selector_sidebar.append(tr);

    tr.onclick = function () {
        console.log(sidebar_index)
        console.log(state.sidebar[sidebar_index])
        Catio.pick_a_tile(sidebar_index, state)
        console.log (state)
    };

    R.range(0,tile_selector_sidebar_columns).forEach(function() {
    }
    )
}
)


// R.range(0, tile_selector_rows).forEach(function (row_index) {
//     const tr = document.createElement("tr");
//     tile_selector.append(tr);

//     R.range(0, tile_selector_columns).forEach(function (sidebar_index) {
//         const td = document.createElement("td");
//         td.id = `cat${state.sidebar[sidebar_index]}`;
//         td.classList.add ();
//         td.tabIndex = 0;
//         td.textContent = td.id;

//         td.onclick = function () {
//             // this sets the grid reference of which of the 3 tiles is selected
//             selected_tile_slot = td.id;
//             // this gives the game the id of the specific tile that is going
//             // to be played
//             tile_to_play = td.className;
//             console.log(tile_to_play);
//             td.className = "";
//             td.classList.add (`cat${Catio.draw_tile_id()}`);
//             // tile_to_play = td.className;
//         };
//         tr.append(td);
//     });
// });




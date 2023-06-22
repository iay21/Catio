import R from "./ramda.js";
import Catio from "./Catio.js";


// defines the number of rows and columns in the board
const game_rows = 6;
const game_columns = 6;
// const tile_id_database = {
//     0: "A1", 1: "A2", 2: "A3", 3: "A4", 4: "A5", 5: "A6",
//     6: "B1", 7: "B2", 8: "B3", 9: "B4", 10: "B5", 11: "B6",
//     12: "E1", 13: "E2", 14: "E3", 15: "E4", 16: "E5", 17: "E6",
//     18: "F1", 19: "F2", 20: "F3", 21: "F4", 22: "F5", 23: "F6",
//     24: "M1", 25: "M2", 26: "M3", 27: "M4", 28: "M5", 29: "M6",
//     30: "S1", 31: "S2", 32: "S3", 33: "S4", 34: "S5", 35: "S6",
// };

/** Game Board */
// passes the css style sheet the value of game-rows and game-columns
// as defined here in main.js
document.documentElement.style.setProperty("--game-rows", game_rows);
document.documentElement.style.setProperty("--game-columns", game_columns);

// creates the game board as defined in index.html
const game_board = document.getElementById("game_board");

let board_state = Catio.create_empty_board();

R.range(0, game_rows).forEach(function (row_index) {
    const tr = document.createElement("tr");
    game_board.append(tr);

    R.range(0, game_columns).forEach(function (column_index) {
        const td = document.createElement("td");
        td.id = `${column_index},${row_index}`;
        td.tabIndex = 0;
        // td.textContent = td.id;

        td.onclick = function () {
            if (is_tile_selected()) {
                // TO IMPLEMENT if is play valid function {}
                // FIX THE PLAY FUNCTION AHH
                board_state = Catio.play_tile(
                    tile_to_play,row_index,column_index,board_state
                    );
                console.log (board_state);
                // selected_tile_slot = Catio.draw_tile_id()
                // td.classList.remove()
                // td.classList.add(tile_to_play);
                // console.log (td.className);
                // this stops you placing more than 1 tile
                // selected_tile_slot.classList.remove()
                // selected_tile_slot.classList.add(tile_to_play)
                selected_tile_slot = null;
            }
            else {
                // pass;
            }

        };
        tr.append(td);
    });
});



/** Tile selector */
// creates the game board as defined in index.html
const tile_selector = document.getElementById("tile_selector");

const tile_selector_rows = 3;
const tile_selector_columns = 1;
let tile_to_play = "none";
let selected_tile_slot = null;

/* checks that a tile to play has been selected */
const is_tile_selected = function (){
    return selected_tile_slot !== null;
};

document.documentElement.style.setProperty(
    "--tile-selector-rows", tile_selector_rows
    );
document.documentElement.style.setProperty(
    "--tile-selector-columns", tile_selector_columns
    );

R.range(0, tile_selector_rows).forEach(function (row_index) {
    const tr = document.createElement("tr");
    tile_selector.append(tr);

    R.range(0, tile_selector_columns).forEach(function (column_index) {
        const td = document.createElement("td");
        td.id = `selector,${row_index}`;
        td.classList.add (`cat${Catio.draw_tile_id()}`);
        td.tabIndex = 0;
        // td.textContent = `${row_index}`;

        td.onclick = function () {
            // this sets the grid reference of which of the 3 tiles is selected
            selected_tile_slot = td.id;
            // this gives the game the id of the specific tile that is going
            // to be played
            tile_to_play = td.className;
            console.log(tile_to_play);
            td.className = "";
            td.classList.add (`cat${Catio.draw_tile_id()}`);
            // tile_to_play = td.className;
        };
        tr.append(td);
    });
});




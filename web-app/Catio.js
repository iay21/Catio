import R from "./ramda.js";

/**
 * Catio.js is a module to model and play "Catio" which is a game based
 * on the board game "Town 66" by Oink games.
 * https://boardgamegeek.com/boardgame/361212/town-66
 * https://oinkgames.com/en/games/analog/town-66/
 * The game takes inspiration from my family cat (baggy) and our
 * neighbour's cat (ernie) who both fight over space on our patio in summer.
 * All artwork produced by Imogen Young.
 * @namespace Catio
 * @author Imogen Young
 * @version 06/2023
 */

const Catio = {};

/**
 * A State is contains the Board (array of arrays),
 * Sidebar (array of 3 values), and the picked (number)
 * @typedef {Object} State
 * @memberof Catio
 */

/**
 * A Board is a square grid in which different tiles can be placed
 * The default is empty and the tiles can be placed to fill an empty position
 * It is implemented as an array of rows of tiles or empty positions
 * @typedef {Tile_or_empty[][]} Board
 * @memberof Catio
 */

/**
 * A Sidebar is a list of 3 values - given tiles that can be placed
 * per turn.
 * It is initially populated by 3 random numbers (between 1-36)
 * It is implemented as an array of rows of tiles or empty positions
 * @typedef {Tile[]} Sidebar
 * @memberof Catio
 */

/**
 * Picked is the value of the tile identifer that has been picked
 * by the user to be played
 * @typedef {number} Picked
 * @memberof Catio
 */

/**
 * A tile has both a type of cat and a background colour
 * Each tile is identified by a number, there are 36 tile which are
 * representated by 1-36
 * The number 0 represents no tile
 * @memberof Catio
 * @typedef {number} Tile
 */

/**
 * Either a tile or an empty position
 * @typedef {(Tile | "empty")} Tile_or_empty
 * @memberof Catio
 */

// === SET UP === //

/* returns a random number between 0-35*/
/* gotta add no drawing duplicates later slay*/
const random_1_36 = function () {
    let min = Math.ceil(1);
    let max = Math.floor(36);
    return Math.floor(Math.random() * (max - min) + min);
};

// creates a 6x6 grid of 0s
const create_empty_board = function (width = 6, height = 6) {
    return R.repeat(R.repeat(0, height), width);
};

// creates a list of 3 randomly generated numbers
const create_sidebar = function (width = 1, height = 3) {
    return [random_1_36(), random_1_36(), random_1_36()]
    // return R.repeat(R.repeat((random_1_36()), height), width);
  // return [12,3,24];
};

/**
 * @returns {Catio.State} a 6 arrays with 6 values to create the board of
 * numbers, an array of 3 radom values between 1-36 to create the sidebar,
 * and one number which represents the tile to be placed
 */
Catio.create_state = function () {
    return {
        "board": create_empty_board(),
        "sidebar": create_sidebar(),
        "picked": 0
    };
};

// should be produdcing something like this:
// state = {
//   board : [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//   sidebar : [12, 3, 24]
//   picked : 0
// }
//  (i think, please let it be this ((i will cry if not))


// === CHECKING MOVE VALIDITIY === //

// checks if the space the player is trying to place a tile in is
// currently empty or not
// returns true if the tile is currently empty (therefore move is valid)
const is_space_currently_empty = function (column_index, row_index, state) {
    return state.board[column_index][row_index] === 0;
};

// geometric constraints:

// checks if the tile was placed at the "start position" (the top left
// corner of the grid - [0,0])
// true if both column and row is 0 (thus placed in the origin)
const placed_at_origin = function (column_index, row_index) {
    return column_index === 0 && row_index === 0;
};

// checks if the tile is being placed next to another tile
// (the column index and row index specified is adjacent to a
// non 0 value)
const placed_adjacent_to_other_tiles = function (
    column_index,
    row_index,
    state
) {
    return (
        state.board[column_index][row_index + 1] !== 0
        || (state.board[column_index][row_index - 1]) !== 0
        || (state.board[column_index + 1][row_index]) !== 0
        || (state.board[column_index - 1][row_index]) !== 0
    );
};

// checks if the tile is placed in a location allowed by the overall
// placement geometry rules:
// tile must be placed either at the start position (0,0)
// or adjacent to a non empty position
const placed_geometrically_correct = function (column_index, row_index, state) {
    return (
        placed_at_origin(column_index, row_index)
        || placed_adjacent_to_other_tiles(column_index, row_index, state)
    );
};

// avoiding duplicates:

// === BUG === --> the 0&6 is the same as 6%6 so the game treats purple and
// empty as the same colour

// goes through the column that the tile is being placed in
// if the modulus(6) of that specificly indexed value is the same
// as the modulus(6) of the picked value, then they will be the same colour
// using !== means that it returns true if they are Not equal (thus it is a
// valid move)
// the ands mean that everything must be true to overall return true
// therefore this outputs true if there are no colour duplicates in that column
const no_duplicate_colours_column = function (column_index, state) {
    return (
        (state.board[column_index][0]) % 6 !== (state.picked) % 6
        && (state.board[column_index][1]) % 6 !== (state.picked) % 6
        && (state.board[column_index][2]) % 6 !== (state.picked) % 6
        && (state.board[column_index][3]) % 6 !== (state.picked) % 6
        && (state.board[column_index][4]) % 6 !== (state.picked) % 6
        && (state.board[column_index][5]) % 6 !== (state.picked) % 6
    );
};

// goes through the row that the tile is being placed in
// if the modulus(6) of that specificly indexed value is the same
// as the modulus(6) of the picked value, then they will be the same colour
// using !== means that it returns true if they are Not equal (thus it is a
// valid move)
// the ands mean that everything must be true to overall return true
// therefore this outputs true if there are no colour duplicates in that row
const no_duplicate_colours_row = function (row_index, state) {
    return (
        (state.board[0][row_index]) % 6 !== (state.picked) % 6
        && (state.board[1][row_index]) % 6 !== (state.picked) % 6
        && (state.board[2][row_index]) % 6 !== (state.picked) % 6
        && (state.board[3][row_index]) % 6 !== (state.picked) % 6
        && (state.board[4][row_index]) % 6 !== (state.picked) % 6
        && (state.board[5][row_index]) % 6 !== (state.picked) % 6
    );
};

// all cats of the same type will be within a number range
// eg all "baggy" cats will be in the range 7<= x <= 12
// this checks first what range the picked value is in
// then looks at all the other values in the same column as the colum index
// and if any of those values are in the same range as the picked value,
// it returns false (move is not valid)
// otherwise, it returns true (move is valid)
const no_duplicate_cats_column = function (column_index, state) {
    if (1 <= state.picked && state.picked <= 6) {
        if (
            1 <= state.board[column_index][0]
            && state.board[column_index][0] <= 6
        ) {
            return false;
        }
        if (
            1 <= state.board[column_index][1]
            && state.board[column_index][1] <= 6
        ) {
            return false;
        }
        if (
            1 <= state.board[column_index][2]
            && state.board[column_index][2] <= 6
        ) {
            return false;
        }
        if (
            1 <= state.board[column_index][3]
            && state.board[column_index][3] <= 6
        ) {
            return false;
        }
        if (
            1 <= state.board[column_index][4]
            && state.board[column_index][4] <= 6
        ) {
            return false;
        }
        if (
            1 <= state.board[column_index][5]
            && state.board[column_index][5] <= 6
        ) {
            return false;
        }
    }
    if (7 <= state.picked && state.picked <= 12) {
        if (
            7 <= state.board[column_index][0]
            && state.board[column_index][0] <= 12
        ) {
            return false;
        }
        if (
            7 <= state.board[column_index][1]
            && state.board[column_index][1] <= 12
        ) {
            return false;
        }
        if (
            7 <= state.board[column_index][2]
            && state.board[column_index][2] <= 12
        ) {
            return false;
        }
        if (
            7 <= state.board[column_index][3]
            && state.board[column_index][3] <= 12
        ) {
            return false;
        }
        if (
            7 <= state.board[column_index][4]
            && state.board[column_index][4] <= 12
        ) {
            return false;
        }
        if (
            7 <= state.board[column_index][5]
            && state.board[column_index][5] <= 12
        ) {
            return false;
        }
    }
    if (13 <= state.picked && state.picked <= 18) {
        if (
            13 <= state.board[column_index][0]
            && state.board[column_index][0] <= 18
        ) {
            return false;
        }
        if (
            13 <= state.board[column_index][1]
            && state.board[column_index][1] <= 18
        ) {
            return false;
        }
        if (
            13 <= state.board[column_index][2]
            && state.board[column_index][2] <= 18
        ) {
            return false;
        }
        if (
            13 <= state.board[column_index][3]
            && state.board[column_index][3] <= 18
        ) {
            return false;
        }
        if (
            13 <= state.board[column_index][4]
            && state.board[column_index][4] <= 18
        ) {
            return false;
        }
        if (
            13 <= state.board[column_index][5]
            && state.board[column_index][5] <= 18
        ) {
            return false;
        }
    }
    if (19 <= state.picked && state.picked <= 24) {
        if (
            19 <= state.board[column_index][0]
            && state.board[column_index][0] <= 24
        ) {
            return false;
        }
        if (
            19 <= state.board[column_index][1]
            && state.board[column_index][1] <= 24
        ) {
            return false;
        }
        if (
            19 <= state.board[column_index][2]
            && state.board[column_index][2] <= 24
        ) {
            return false;
        }
        if (
            19 <= state.board[column_index][3]
            && state.board[column_index][3] <= 24
        ) {
            return false;
        }
        if (
            19 <= state.board[column_index][4]
            && state.board[column_index][4] <= 24
        ) {
            return false;
        }
        if (
            19 <= state.board[column_index][5]
            && state.board[column_index][5] <= 24
        ) {
            return false;
        }
    }
    if (25 <= state.picked && state.picked <= 30) {
        if (
            25 <= state.board[column_index][0]
            && state.board[column_index][0] <= 30
        ) {
            return false;
        }
        if (
            25 <= state.board[column_index][1]
            && state.board[column_index][1] <= 30
        ) {
            return false;
        }
        if (
            25 <= state.board[column_index][2]
            && state.board[column_index][2] <= 30
        ) {
            return false;
        }
        if (
            25 <= state.board[column_index][3]
            && state.board[column_index][3] <= 30
        ) {
            return false;
        }
        if (
            25 <= state.board[column_index][4]
            && state.board[column_index][4] <= 30
        ) {
            return false;
        }
        if (
            25 <= state.board[column_index][5]
            && state.board[column_index][5] <= 30
        ) {
            return false;
        }
    }
    if (31 <= state.picked && state.picked <= 36) {
        if (
            31 <= state.board[column_index][0]
            && state.board[column_index][0] <= 36
        ) {
            return false;
        }
        if (
            31 <= state.board[column_index][1]
            && state.board[column_index][1] <= 36
        ) {
            return false;
        }
        if (
            31 <= state.board[column_index][2]
            && state.board[column_index][2] <= 36
        ) {
            return false;
        }
        if (
            31 <= state.board[column_index][3]
            && state.board[column_index][3] <= 36
        ) {
            return false;
        }
        if (
            31 <= state.board[column_index][4]
            && state.board[column_index][4] <= 36
        ) {
            return false;
        }
        if (
            31 <= state.board[column_index][5]
            && state.board[column_index][5] <= 36
        ) {
            return false;
        }
    }
    return true;
};

// all cats of the same type will be within a number range
// eg all "baggy" cats will be in the range 7<= x <= 12
// this checks first what range the picked value is in
// then looks at all the other values in the same row as the row index
// and if any of those values are in the same range as the picked value,
// it returns false (move is not valid)
// otherwise, it returns true (move is valid)
const no_duplicate_cats_row = function (row_index, state) {
    if (1 <= state.picked && state.picked <= 6) {
        if (1 <= state.board[0][row_index] && state.board[0][row_index] <= 6) {
            return false;
        }
        if (1 <= state.board[1][row_index] && state.board[1][row_index] <= 6) {
            return false;
        }
        if (1 <= state.board[2][row_index] && state.board[2][row_index] <= 6) {
            return false;
        }
        if (1 <= state.board[3][row_index] && state.board[3][row_index] <= 6) {
            return false;
        }
        if (1 <= state.board[4][row_index] && state.board[4][row_index] <= 6) {
            return false;
        }
        if (1 <= state.board[5][row_index] && state.board[5][row_index] <= 6) {
            return false;
        }
    }
    if (7 <= state.picked && state.picked <= 12) {
        if (7 <= state.board[0][row_index] && state.board[0][row_index] <= 12) {
            return false;
        }
        if (7 <= state.board[1][row_index] && state.board[1][row_index] <= 12) {
            return false;
        }
        if (7 <= state.board[2][row_index] && state.board[2][row_index] <= 12) {
            return false;
        }
        if (7 <= state.board[3][row_index] && state.board[3][row_index] <= 12) {
            return false;
        }
        if (7 <= state.board[4][row_index] && state.board[4][row_index] <= 12) {
            return false;
        }
        if (7 <= state.board[5][row_index] && state.board[5][row_index] <= 12) {
            return false;
        }
    }
    if (13 <= state.picked && state.picked <= 18) {
        if (
            13 <= state.board[0][row_index]
            && state.board[0][row_index] <= 18
        ) {
            return false;
        }
        if (
            13 <= state.board[1][row_index]
            && state.board[1][row_index] <= 18
        ) {
            return false;
        }
        if (
            13 <= state.board[2][row_index]
            && state.board[2][row_index] <= 18
        ) {
            return false;
        }
        if (
            13 <= state.board[3][row_index]
            && state.board[3][row_index] <= 18
        ) {
            return false;
        }
        if (
            13 <= state.board[4][row_index]
            && state.board[4][row_index] <= 18
        ) {
            return false;
        }
        if (
            13 <= state.board[5][row_index]
            && state.board[5][row_index] <= 18
        ) {
            return false;
        }
    }
    if (19 <= state.picked && state.picked <= 24) {
        if (
            19 <= state.board[0][row_index]
            && state.board[0][row_index] <= 24
        ) {
            return false;
        }
        if (
            19 <= state.board[1][row_index]
            && state.board[1][row_index] <= 24
        ) {
            return false;
        }
        if (
            19 <= state.board[2][row_index]
            && state.board[2][row_index] <= 24
        ) {
            return false;
        }
        if (
            19 <= state.board[3][row_index]
            && state.board[3][row_index] <= 24
        ) {
            return false;
        }
        if (
            19 <= state.board[4][row_index]
            && state.board[4][row_index] <= 24
        ) {
            return false;
        }
        if (
            19 <= state.board[5][row_index]
            && state.board[5][row_index] <= 24
        ) {
            return false;
        }
    }
    if (25 <= state.picked && state.picked <= 30) {
        if (
            25 <= state.board[0][row_index]
            && state.board[0][row_index] <= 30
        ) {
            return false;
        }
        if (
            25 <= state.board[1][row_index]
            && state.board[1][row_index] <= 30
        ) {
            return false;
        }
        if (
            25 <= state.board[2][row_index]
            && state.board[2][row_index] <= 30
        ) {
            return false;
        }
        if (
            25 <= state.board[3][row_index]
            && state.board[3][row_index] <= 30
        ) {
            return false;
        }
        if (
            25 <= state.board[4][row_index]
            && state.board[4][row_index] <= 30
        ) {
            return false;
        }
        if (
            25 <= state.board[5][row_index]
            && state.board[5][row_index] <= 30
        ) {
            return false;
        }
    }
    if (31 <= state.picked && state.picked <= 36) {
        if (
            31 <= state.board[0][row_index]
            && state.board[0][row_index] <= 36
        ) {
            return false;
        }
        if (
            31 <= state.board[1][row_index]
            && state.board[1][row_index] <= 36
        ) {
            return false;
        }
        if (
            31 <= state.board[2][row_index]
            && state.board[2][row_index] <= 36
        ) {
            return false;
        }
        if (
            31 <= state.board[3][row_index]
            && state.board[3][row_index] <= 36
        ) {
            return false;
        }
        if (
            31 <= state.board[4][row_index]
            && state.board[4][row_index] <= 36
        ) {
            return false;
        }
        if (
            31 <= state.board[5][row_index]
            && state.board[5][row_index] <= 36
        ) {
            return false;
        }
    }
    return true;
};

const no_duplicates = function (column_index, row_index, state) {
    return (
        no_duplicate_colours_column(column_index, state)
        && no_duplicate_colours_row(row_index, state)
        && no_duplicate_cats_column(column_index, state)
        && no_duplicate_cats_row(row_index, state)
    );
};

/**
 * @param {number} column_index the number column the user places the tile in
 * @param {number} row_index row of the column the user places the tile in
 * @returns {boolean} returns true if all the move requirements are met for a
 * valid move
 * checks if the space where the user is placing the tile is empty,
 * if the tile is either placed at the origin (0,0) or adjacent to another
 * placed tile,
 * and if the move obeys the duplicate rules (no duplicate colours or type of
 * cat in the row or column)
*/
Catio.is_valid_move = function (column_index, row_index, state) {
    return (
        is_space_currently_empty(column_index, row_index, state)
        && placed_geometrically_correct(column_index, row_index, state)
        && no_duplicates(column_index, row_index, state)
    );
};

// === PLACING TILE PROCESS === //

const update_picked = function (sidebar_index, state) {
  state.picked = state.sidebar[sidebar_index];
};

/**
 * @param {Catio.Sidebar} sidebar the list of 3 values (tiles available to pick)
 * @param {number} sidebar_index row of the sidebar value being chosen (0|1|2)
 * @returns {Catio.State} update only the picked value to be the value selected
 * from the sidebar
*/
Catio.pick_a_tile = function (sidebar_index, state) {
    return {
        "board": state.board,
        "sidebar": state.sidebar,
        "picked": update_picked(sidebar_index, state)
    };
};

//this does this - updates the picked value (hopefully)
// state = {
//   board : [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//   sidebar : [12, 3, 24]
//   picked : 12
// }


// updates the correct place on grid (determined by column and row index)
// with the value of picked (places that value tile down)
const update_board = function (column_index, row_index, state) {
    console.log(R.update(
        column_index,
        R.update(row_index, state.picked, state.board[column_index]),
        state.board
    ))
    return state.board = R.update(
        column_index,
        R.update(row_index, state.picked, state.board[column_index]),
        state.board
    );
};

// freddie if you read this it is 11:33am friday,
// I have not slept since wedesday night,
// at one point I could place peices now it is not working
// i have no idea why it isnt upating the function :')
// I am loosin gmy mind - no clue whats going on :(
// it is managing to go through to the board section of place_tile
// and the update board function is working to create the new array of arrays
// so something must be fucking up in the re-writing to state.board

/**
* @param {number} column_index the number column the user places the tile in
* @param {number} row_index row of the column the user places the tile in
* @returns {Catio.State} first checks if the move to be make is valid
* if the move is valud: it updates the board so that the picked tile is placed
* in the correct column and row (changes value of that number from 0 - the
* number value of picked)
* Additionally changes picked value back to 0 to refresh
* ready for a new turn
* if the move is not valid, it returns original state
*/
Catio.place_a_tile = function (column_index, row_index, state) {
    if (Catio.is_valid_move(column_index, row_index, state)) {
        return {
            "board": update_board(column_index, row_index, state),
            "sidebar": state.sidebar,
            "picked": 0
        };
    }
    return state;
};

// hopefully this all works and then adds that value to the board
// eg
// state = {
//   board : [12,0,0,0,0,0]
//               [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//   sidebar : [12, 3, 24]
//   picked : 0
// }


// updates the selected row of the sidebar to a new randomly generated
// number (representing a new tile to place)
// Potential update -> make it so no duplicate tiles
const update_sidebar = function (sidebar_index, state) {
    return R.update(
        sidebar_index,
        random_1_36(),
        state.sidebar_index
    );
};

/**
* @param {Catio.Sidebar} sidebar the list of 3 values (tiles available to pick)
* @returns {Catio.State} updates the sidebar such that the tile value that was
* just placed will be updated to a new random number
*/
Catio.draw_new_sidebar_tile = function (sidebar_index, state) {
    return {
        "board": state.Board,
        "sidebar": update_sidebar(sidebar_index, state),
        "picked": state.picked
    };
};

Catio.random_new_sidebar = function (){
    return [random_1_36(), random_1_36(), random_1_36()];
};

// ideally this should then update the state like this
// state = {
//   board : [12,0,0,0,0,0]
//               [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//               [0,0,0,0,0,0]
//   sidebar : [19, 3, 24]
//   picked : 0
// }



// === END CONDITIONS === //

const set_selected_tile_to_n = function (n, state) {
    return {
        "board": state.Board,
        "sidebar": state.sidebar,
        "picked": state.sidebar[n]
    };
}

const no_moves_tile_n = function (n, state) {
    const zero_state = set_selected_tile_to_n(n, state)
    return !R.range(0,6).some(function(i) {
        return R.range(0,6).some(function(j) {
            return Catio.is_valid_move(i, j, zero_state);
        });
    });
};

/**
* @param {Catio.State} state the state of the game being passed in
* @returns {boolean} returns true if the game is over (no valid moves left)
*/
Catio.is_game_over = function (state) {
    return R.range(0,3).every(function(n) {
        return no_moves_tile_n(n, state)
    } );
};

Catio.score = function (board) {
  // takes the board, counts up how many non empty things there are
  // the number of non empty = score
  // score could keep updating every move or it could just show
  // on one pop up screen at the end
  // a pop up with a cheeky cat could be fun??
};





export default Object.freeze(Catio);
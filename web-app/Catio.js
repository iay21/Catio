import R from "./ramda.js";

/**
 * Catio.js is a module to model and play "Catio" which is a game based
 * on the board game "Town 66" by Oink games.
 * https://boardgamegeek.com/boardgame/361212/town-66
 * https://oinkgames.com/en/games/analog/town-66/
 * The game takes inspiration from my family cat (baggy) and our
 * neighbour's cat (ernie) who both fight over space on our patio in summer.
 * All artwork produced by Imogen Young.
 * @namespace Connect4
 * @author Imogen Young
 * @version 06/2023
 */

const Catio = {};

/**
 * A Board is a square grid in which different tiles can be placed
 * The default is empty and the tiles can be placed to fill an empty position
 * It is implemented as an array of rows of tiles or empty positions
 * @typedef {Catio.Tile_or_empty[][]} Board
 * @memberof Catio
 */

/**
 * Either a tile or an empty position
 * @typedef {(Catio.Tile | "empty")} Tile_or_empty
 */

/**
 * A tile has both a type of cat and a background colour
 * there are 6 types of cat and 6 background colours making a total of
 * 36 unique tiles
 * @typedef {'cat and number'} Tile
 * @memberof Catio
 */

/**
 *@returns {Catio.Board} A 6x6 catio board - 6 colums each with 6 strings saying "empty"
 */
Catio.create_empty_board = function (width = 6, height = 6) {
  return R.repeat(R.repeat("empty", height), width);
};


/**
 * @param {Catio.Tile} tile the tile being placed on the board
 * @param {number} column the column the tile is being placed into
 * @param {number} row the row the tile is being placed into
 * @returns {Catio.Board} A new board with a tile placed in the specified
 * column and row
 */
Catio.play_tile = function (tile_to_play, row_index, column_index, board) {
  return R.update (
    column_index,
    R.update (row_index, tile_to_play, board[column_index])
  );
};

/**
 * @param {Catio.Tile} tile the tile being placed on the board
 * @param {number} column the column the tile is being placed into
 * @param {number} row the row the tile is being placed into
 * @returns {boolean} true if play follows the rules of the game, false if not
*/
Catio.is_play_valid = function (tile, row, column, board) {
  // check if tile is adjacent to placed tile (or in 0,0)
  // first check if column index is +-1 from a non empty cell
  // then check if row index is +-1 from a non empty cell
  // if either of those is true then it *should* mean its valid adjacent

  // check if colour is unique in col
  // cycle through the col its being placed in
  // check if there are duplicats of the mod of each id number

  // same for rows,
  // check the [row_index] position of each col to see if there are mod duplicates

  // check if cat is unique in col
  // create groups of 6? then check if two in that group present??
  // idk man

};

/* returns a random number between 0-35*/
/* gotta add no drawing duplicates later slay*/
Catio.draw_tile_id = function () {
  let min = Math.ceil(0);
  let max = Math.floor(36);
  return (`cat${Math.floor(Math.random() * (max - min) + min)}`)
;};


Catio.is_game_over = function (board) {
  // for each of the 3 tiles that are available to place:
  // for each empty square on the board
  // is placing the squre there valid?
  // if all 3 cant be placed anywhere in a square thats valid then game over
};

Catio.score = function(board) {
  // takes the board, counts up how many non empty things there are
  // the number of non empty = score
  // score could keep updating every move or it could just show
  // on one pop up screen at the end
  // a pop up with a cheeky cat could be fun??
}

export default Object.freeze(Catio);

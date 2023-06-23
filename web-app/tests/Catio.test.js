import Catio from "../Catio.js";
import R from "../ramda.js";

describe("Is valid move", function () {
    it(
        `Given an empty board with no tiles placed,
        when the player places a tile at the origin - (0,0) indexed,
        then the is_valid_move function should return true`, function () {
        const state = {
            board: [
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0]
            ],
            sidebar: [12, 3, 24],
            picked: 17
        };
        if (Catio.is_valid_move(0, 0, state) === false) {
            throw new Error(
                "Function is not allowing the valid start move of playing any tile in the origin square (0,0)"
            );
        }
    });

    it(
        `Given an empty board with no tiles placed,
        when the player places a tile not at the origin,
        then the is_valid_move function should return false`, function () {
        const state = {
            board: [
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0]
            ],
            sidebar: [12, 3, 24],
            picked: 17
        };
        if (Catio.is_valid_move(3, 4, state)) {
            throw new Error(
                "function is incorrectly allowing the placement of the first tile not at the origin position"
            );
        }
    });

    it(
        `Given a board with only one tile placed,
        when the player places a tile where a tile already exists,
        then the is_valid_move function should return false`, function () {
        const state = {
            board: [
                [3, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0]
            ],
            sidebar: [12, 3, 24],
            picked: 17
        };
        if (Catio.is_valid_move(3, 4, state)) {
            throw new Error(
                "function is incorrectly saying that the it is valid to place a tile in a position where there already is a tile"
            );
        }
    });

    it(
        `Given a board with pnly one tile placed,
        when the player places a tile next to the start tile,
        then the is_valid_move function should return true`, function () {
        const state = {
            board: [
                [3, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0]
            ],
            sidebar: [12, 3, 24],
            picked: 17
        };
        if (Catio.is_valid_move(1, 0, state) === false) {
            throw new Error(
                "the function incorrectly says that the tile being placed is not adjacent to another tile"
            );
        }
    });

    it(
        `Given a board with only one tile placed,
        when the player places a tile not next to the start tile,
        then the is_valid_move function should return false`, function () {
        const state = {
            board: [
                [3, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0]
            ],
            sidebar: [12, 3, 24],
            picked: 17
        };
        if (Catio.is_valid_move(3, 4, state)) {
            throw new Error(
                "the function incorrectly says that the tile is being placed adjacent to an existing tile"
            );
        }
    });

    it(
        `Given a board with one "yellow" tile already in column 1,
        when the player places a "yellow" tile in column 1,
        then the is_valid_move function should return false`, function () {
        const state = {
            board: [
                [3, 0, 0, 0, 0, 0],
                [20, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0]
            ],
            sidebar: [12, 3, 24],
            picked: 26
        };
        if (Catio.is_valid_move(1, 1, state)) {
            throw new Error(
                "the function has not picked up that there are two tiles of the same colour in the same column"
            );
        }
    });

    it(
        `Given a board with one "yellow" tile already in row 1,
        when the player places a "yellow" tile in row 1,
        then the is_valid_move function should return false`, function () {
        const state = {
            board: [
                [3, 20, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0]
            ],
            sidebar: [12, 3, 24],
            picked: 26
        };
        if (Catio.is_valid_move(1, 1, state)) {
            throw new Error(
                "the function has not picked up that there are two tiles of the same colour in the same row"
            );
        }
    });

    it(
        `Given a board with one "max" tile already in column 1,
        when the player places a "max" tile in column 1,
        then the is_valid_move function should return false`, function () {
        const state = {
            board: [
                [3, 0, 0, 0, 0, 0],
                [28, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0]
            ],
            sidebar: [12, 3, 24],
            picked: 26
        };
        if (Catio.is_valid_move(1, 1, state)) {
            throw new Error(
                "the function has not picked up that there are two tiles of the same cat type in the same column"
            );
        }
    });

    it(
        `Given an empty board with one "max" tile already in row 1,
        when the player places a "max" tile in row 1,
        then the is_valid_move function should return false`, function () {
        const state = {
            board: [
                [3, 28, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0]
            ],
            sidebar: [12, 3, 24],
            picked: 26
        };
        if (Catio.is_valid_move(1, 1, state)) {
            throw new Error(
                "the function has not picked up that there are two tiles of the same cat type in the same row"
            );
        }
    });

    it(
        `Given a partially filled board,
        when the player places a tile that obeys all placement rules,
        then the is_valid_move function should return true`, function () {
        const state = {
            board: [
                [22, 32, 0, 9, 1, 0],
                [35, 13, 3, 26, 10, 0],
                [8, 21, 16, 0, 0, 0],
                [0, 29, 19, 0, 0, 0],
                [0, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0, 0]
            ],
            sidebar: [12, 3, 24],
            picked: 16
        };
        if (Catio.is_valid_move(3, 3, state) === false) {
            throw new Error(
                "the function incorrectly said that this move is not valid"
            );
        }
    });

});

// describe("Is valid move", function () {
//     it(
//         `Given an empty board with no tiles placed,
//         when the player places a tile at the origin - (0,0) indexed,
//         then the is_valid_move function should return true`,
//         function () {
//         const state = {
//                 board: [
//                     [0, 0, 0, 0, 0, 0],
//                     [0, 0, 0, 0, 0, 0],
//                     [0, 0, 0, 0, 0, 0],
//                     [0, 0, 0, 0, 0, 0],
//                     [0, 0, 0, 0, 0, 0],
//                     [0, 0, 0, 0, 0, 0]
//                 ],
//             sidebar: [12, 3, 24],
//             picked: 12
//         };
//         if (Catio.is_valid_move(0, 0, state) === false) {
//             throw new Error(
//                 " help "
//             );
//         }
//     });
// });

//     it("An empty board is not ended.", function () {
//         const empty_board = Connect4.empty_board();
//         if (Connect4.is_ended(empty_board)) {
//             throw new Error(
//                 "An empty board should not be ended: " +
//                 display_board(empty_board)
//             );
//         }
//     });

//     it("An empty board has all free columns.", function () {
//         const empty_board = Connect4.empty_board();
//         const all_free_slots = R.pipe(
//             R.flatten,
//             R.all(R.equals(0))
//         )(empty_board);
//         if (!all_free_slots) {
//             throw new Error(
//                 "The empty board has filled slots: " +
//                 display_board(empty_board)
//             );
//         }
//     });

//     it("An empty board has no winning player", function () {
//         const empty_board = Connect4.empty_board();
//         if (
//             Connect4.is_winning_for_player(1, empty_board) ||
//             Connect4.is_winning_for_player(2, empty_board)
//         ) {
//             throw new Error(
//                 "The empty board has a winning player: " +
//                 display_board(empty_board)
//             );
//         }
//     });
// });
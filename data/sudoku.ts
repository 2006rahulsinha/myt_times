export const sudokuData = {
  "board": [
    [
      4,
      3,
      1,
      5,
      2,
      9,
      6,
      7,
      8
    ],
    [
      2,
      7,
      6,
      3,
      8,
      1,
      4,
      9,
      5
    ],
    [
      9,
      8,
      5,
      6,
      7,
      4,
      1,
      3,
      2
    ],
    [
      8,
      2,
      4,
      9,
      1,
      3,
      5,
      6,
      7
    ],
    [
      5,
      6,
      9,
      8,
      4,
      7,
      3,
      2,
      1
    ],
    [
      3,
      1,
      7,
      2,
      5,
      6,
      8,
      4,
      9
    ],
    [
      6,
      9,
      8,
      7,
      3,
      5,
      2,
      1,
      4
    ],
    [
      1,
      5,
      3,
      4,
      9,
      2,
      7,
      8,
      6
    ],
    [
      7,
      4,
      2,
      1,
      6,
      8,
      9,
      5,
      3
    ]
  ],
  "editableCells": [
    {
      "row": 0,
      "col": 0
    },
    {
      "row": 1,
      "col": 4
    },
    {
      "row": 1,
      "col": 0
    },
    {
      "row": 3,
      "col": 3
    },
    {
      "row": 2,
      "col": 7
    }
  ]
};

export function getEmptyBoard(): (number | null)[][] {
  const { board, editableCells } = sudokuData;
  const emptyBoard: (number | null)[][] = board.map((row) =>
    row.map((cell) => cell)
  );

  editableCells.forEach(({ row, col }) => {
    emptyBoard[row][col] = null;
  });

  return emptyBoard;
}

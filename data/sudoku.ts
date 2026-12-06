export const sudokuData = {
  "board": [
    [
      4,
      2,
      7,
      3,
      6,
      1,
      9,
      8,
      5
    ],
    [
      6,
      3,
      5,
      7,
      8,
      9,
      2,
      4,
      1
    ],
    [
      1,
      9,
      8,
      5,
      4,
      2,
      6,
      3,
      7
    ],
    [
      7,
      6,
      4,
      1,
      5,
      8,
      3,
      2,
      9
    ],
    [
      3,
      5,
      1,
      2,
      9,
      6,
      4,
      7,
      8
    ],
    [
      9,
      8,
      2,
      4,
      3,
      7,
      5,
      1,
      6
    ],
    [
      8,
      1,
      6,
      9,
      2,
      3,
      7,
      5,
      4
    ],
    [
      5,
      7,
      3,
      6,
      1,
      4,
      8,
      9,
      2
    ],
    [
      2,
      4,
      9,
      8,
      7,
      5,
      1,
      6,
      3
    ]
  ],
  "editableCells": [
    {
      "row": 1,
      "col": 5
    },
    {
      "row": 3,
      "col": 3
    },
    {
      "row": 8,
      "col": 0
    },
    {
      "row": 2,
      "col": 0
    },
    {
      "row": 0,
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

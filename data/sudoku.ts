export const sudokuData = {
  "board": [
    [
      4,
      2,
      7,
      5,
      9,
      1,
      6,
      3,
      8
    ],
    [
      3,
      9,
      5,
      4,
      8,
      6,
      2,
      7,
      1
    ],
    [
      1,
      8,
      6,
      7,
      2,
      3,
      5,
      4,
      9
    ],
    [
      6,
      7,
      4,
      1,
      3,
      9,
      8,
      5,
      2
    ],
    [
      8,
      5,
      9,
      6,
      7,
      2,
      3,
      1,
      4
    ],
    [
      2,
      3,
      1,
      8,
      5,
      4,
      9,
      6,
      7
    ],
    [
      9,
      1,
      3,
      2,
      6,
      7,
      4,
      8,
      5
    ],
    [
      7,
      6,
      8,
      9,
      4,
      5,
      1,
      2,
      3
    ],
    [
      5,
      4,
      2,
      3,
      1,
      8,
      7,
      9,
      6
    ]
  ],
  "editableCells": [
    {
      "row": 1,
      "col": 0
    },
    {
      "row": 2,
      "col": 3
    },
    {
      "row": 4,
      "col": 8
    },
    {
      "row": 0,
      "col": 4
    },
    {
      "row": 8,
      "col": 6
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

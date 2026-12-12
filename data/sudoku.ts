export const sudokuData = {
  "board": [
    [
      3,
      8,
      4,
      9,
      1,
      5,
      2,
      7,
      6
    ],
    [
      6,
      2,
      9,
      7,
      8,
      3,
      1,
      4,
      5
    ],
    [
      5,
      7,
      1,
      6,
      2,
      4,
      9,
      3,
      8
    ],
    [
      9,
      1,
      8,
      2,
      5,
      7,
      4,
      6,
      3
    ],
    [
      4,
      5,
      2,
      8,
      3,
      6,
      7,
      9,
      1
    ],
    [
      7,
      3,
      6,
      1,
      4,
      9,
      8,
      5,
      2
    ],
    [
      1,
      6,
      3,
      4,
      9,
      2,
      5,
      8,
      7
    ],
    [
      2,
      4,
      5,
      3,
      7,
      8,
      6,
      1,
      9
    ],
    [
      8,
      9,
      7,
      5,
      6,
      1,
      3,
      2,
      4
    ]
  ],
  "editableCells": [
    {
      "row": 3,
      "col": 1
    },
    {
      "row": 2,
      "col": 3
    },
    {
      "row": 1,
      "col": 8
    },
    {
      "row": 2,
      "col": 8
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

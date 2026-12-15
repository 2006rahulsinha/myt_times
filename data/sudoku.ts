export const sudokuData = {
  "board": [
    [
      9,
      2,
      4,
      3,
      1,
      7,
      5,
      6,
      8
    ],
    [
      7,
      1,
      5,
      9,
      8,
      6,
      4,
      2,
      3
    ],
    [
      8,
      6,
      3,
      4,
      2,
      5,
      1,
      9,
      7
    ],
    [
      5,
      8,
      2,
      1,
      3,
      9,
      6,
      7,
      4
    ],
    [
      6,
      9,
      7,
      2,
      5,
      4,
      8,
      3,
      1
    ],
    [
      3,
      4,
      1,
      7,
      6,
      8,
      9,
      5,
      2
    ],
    [
      4,
      5,
      9,
      8,
      7,
      3,
      2,
      1,
      6
    ],
    [
      2,
      7,
      8,
      6,
      9,
      1,
      3,
      4,
      5
    ],
    [
      1,
      3,
      6,
      5,
      4,
      2,
      7,
      8,
      9
    ]
  ],
  "editableCells": [
    {
      "row": 6,
      "col": 1
    },
    {
      "row": 2,
      "col": 4
    },
    {
      "row": 2,
      "col": 5
    },
    {
      "row": 4,
      "col": 0
    },
    {
      "row": 0,
      "col": 0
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

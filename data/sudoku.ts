export const sudokuData = {
  "board": [
    [
      8,
      9,
      4,
      5,
      7,
      3,
      2,
      1,
      6
    ],
    [
      1,
      2,
      5,
      6,
      8,
      9,
      3,
      7,
      4
    ],
    [
      7,
      6,
      3,
      4,
      2,
      1,
      8,
      5,
      9
    ],
    [
      4,
      7,
      6,
      8,
      5,
      2,
      1,
      9,
      3
    ],
    [
      9,
      3,
      2,
      7,
      1,
      6,
      4,
      8,
      5
    ],
    [
      5,
      1,
      8,
      9,
      3,
      4,
      7,
      6,
      2
    ],
    [
      3,
      4,
      7,
      1,
      6,
      5,
      9,
      2,
      8
    ],
    [
      2,
      5,
      1,
      3,
      9,
      8,
      6,
      4,
      7
    ],
    [
      6,
      8,
      9,
      2,
      4,
      7,
      5,
      3,
      1
    ]
  ],
  "editableCells": [
    {
      "row": 8,
      "col": 2
    },
    {
      "row": 1,
      "col": 1
    },
    {
      "row": 1,
      "col": 2
    },
    {
      "row": 4,
      "col": 0
    },
    {
      "row": 4,
      "col": 1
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

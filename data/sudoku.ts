export const sudokuData = {
  "board": [
    [
      9,
      4,
      5,
      7,
      1,
      8,
      3,
      6,
      2
    ],
    [
      8,
      3,
      6,
      5,
      4,
      2,
      9,
      7,
      1
    ],
    [
      2,
      7,
      1,
      3,
      6,
      9,
      5,
      8,
      4
    ],
    [
      1,
      2,
      9,
      6,
      8,
      4,
      7,
      5,
      3
    ],
    [
      6,
      5,
      7,
      2,
      9,
      3,
      1,
      4,
      8
    ],
    [
      4,
      8,
      3,
      1,
      5,
      7,
      6,
      2,
      9
    ],
    [
      3,
      1,
      2,
      4,
      7,
      5,
      8,
      9,
      6
    ],
    [
      5,
      6,
      8,
      9,
      2,
      1,
      4,
      3,
      7
    ],
    [
      7,
      9,
      4,
      8,
      3,
      6,
      2,
      1,
      5
    ]
  ],
  "editableCells": [
    {
      "row": 6,
      "col": 4
    },
    {
      "row": 3,
      "col": 2
    },
    {
      "row": 0,
      "col": 1
    },
    {
      "row": 5,
      "col": 0
    },
    {
      "row": 2,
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

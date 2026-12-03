export const sudokuData = {
  "board": [
    [
      6,
      7,
      9,
      5,
      2,
      3,
      4,
      1,
      8
    ],
    [
      4,
      3,
      5,
      9,
      1,
      8,
      7,
      6,
      2
    ],
    [
      2,
      8,
      1,
      6,
      4,
      7,
      3,
      5,
      9
    ],
    [
      9,
      1,
      3,
      4,
      7,
      6,
      8,
      2,
      5
    ],
    [
      7,
      2,
      6,
      3,
      8,
      5,
      1,
      9,
      4
    ],
    [
      5,
      4,
      8,
      2,
      9,
      1,
      6,
      3,
      7
    ],
    [
      8,
      9,
      2,
      1,
      6,
      4,
      5,
      7,
      3
    ],
    [
      3,
      6,
      4,
      7,
      5,
      9,
      2,
      8,
      1
    ],
    [
      1,
      5,
      7,
      8,
      3,
      2,
      9,
      4,
      6
    ]
  ],
  "editableCells": [
    {
      "row": 1,
      "col": 3
    },
    {
      "row": 4,
      "col": 7
    },
    {
      "row": 2,
      "col": 3
    },
    {
      "row": 3,
      "col": 2
    },
    {
      "row": 8,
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

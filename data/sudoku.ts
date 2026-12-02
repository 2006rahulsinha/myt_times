export const sudokuData = {
  "board": [
    [
      9,
      6,
      8,
      3,
      2,
      4,
      7,
      5,
      1
    ],
    [
      7,
      1,
      4,
      5,
      8,
      6,
      3,
      9,
      2
    ],
    [
      3,
      2,
      5,
      1,
      7,
      9,
      4,
      8,
      6
    ],
    [
      8,
      9,
      2,
      4,
      5,
      7,
      6,
      1,
      3
    ],
    [
      1,
      4,
      6,
      9,
      3,
      8,
      2,
      7,
      5
    ],
    [
      5,
      7,
      3,
      2,
      6,
      1,
      9,
      4,
      8
    ],
    [
      2,
      5,
      9,
      8,
      4,
      3,
      1,
      6,
      7
    ],
    [
      6,
      8,
      1,
      7,
      9,
      2,
      5,
      3,
      4
    ],
    [
      4,
      3,
      7,
      6,
      1,
      5,
      8,
      2,
      9
    ]
  ],
  "editableCells": [
    {
      "row": 1,
      "col": 6
    },
    {
      "row": 4,
      "col": 7
    },
    {
      "row": 3,
      "col": 6
    },
    {
      "row": 4,
      "col": 2
    },
    {
      "row": 2,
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

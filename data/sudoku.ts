export const sudokuData = {
  "board": [
    [
      6,
      2,
      7,
      8,
      4,
      1,
      3,
      9,
      5
    ],
    [
      9,
      8,
      5,
      7,
      6,
      3,
      4,
      1,
      2
    ],
    [
      1,
      3,
      4,
      9,
      5,
      2,
      8,
      7,
      6
    ],
    [
      2,
      6,
      8,
      3,
      1,
      4,
      7,
      5,
      9
    ],
    [
      7,
      9,
      3,
      2,
      8,
      5,
      6,
      4,
      1
    ],
    [
      5,
      4,
      1,
      6,
      7,
      9,
      2,
      8,
      3
    ],
    [
      8,
      5,
      2,
      4,
      9,
      6,
      1,
      3,
      7
    ],
    [
      4,
      1,
      6,
      5,
      3,
      7,
      9,
      2,
      8
    ],
    [
      3,
      7,
      9,
      1,
      2,
      8,
      5,
      6,
      4
    ]
  ],
  "editableCells": [
    {
      "row": 8,
      "col": 1
    },
    {
      "row": 0,
      "col": 0
    },
    {
      "row": 3,
      "col": 6
    },
    {
      "row": 4,
      "col": 4
    },
    {
      "row": 1,
      "col": 8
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

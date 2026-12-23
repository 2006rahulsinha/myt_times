export const sudokuData = {
  "board": [
    [
      4,
      5,
      1,
      9,
      8,
      2,
      7,
      6,
      3
    ],
    [
      7,
      8,
      2,
      5,
      3,
      6,
      1,
      9,
      4
    ],
    [
      9,
      6,
      3,
      4,
      7,
      1,
      5,
      8,
      2
    ],
    [
      8,
      4,
      6,
      7,
      2,
      5,
      9,
      3,
      1
    ],
    [
      3,
      2,
      5,
      1,
      6,
      9,
      8,
      4,
      7
    ],
    [
      1,
      9,
      7,
      3,
      4,
      8,
      6,
      2,
      5
    ],
    [
      6,
      1,
      8,
      2,
      5,
      3,
      4,
      7,
      9
    ],
    [
      5,
      3,
      4,
      6,
      9,
      7,
      2,
      1,
      8
    ],
    [
      2,
      7,
      9,
      8,
      1,
      4,
      3,
      5,
      6
    ]
  ],
  "editableCells": [
    {
      "row": 1,
      "col": 2
    },
    {
      "row": 7,
      "col": 3
    },
    {
      "row": 6,
      "col": 4
    },
    {
      "row": 3,
      "col": 1
    },
    {
      "row": 1,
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

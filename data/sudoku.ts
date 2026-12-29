export const sudokuData = {
  "board": [
    [
      5,
      4,
      7,
      3,
      6,
      9,
      8,
      2,
      1
    ],
    [
      9,
      8,
      6,
      2,
      1,
      4,
      7,
      3,
      5
    ],
    [
      1,
      2,
      3,
      8,
      7,
      5,
      4,
      6,
      9
    ],
    [
      7,
      5,
      1,
      9,
      3,
      6,
      2,
      8,
      4
    ],
    [
      4,
      6,
      8,
      5,
      2,
      1,
      3,
      9,
      7
    ],
    [
      2,
      3,
      9,
      7,
      4,
      8,
      1,
      5,
      6
    ],
    [
      8,
      7,
      5,
      4,
      9,
      3,
      6,
      1,
      2
    ],
    [
      6,
      9,
      2,
      1,
      8,
      7,
      5,
      4,
      3
    ],
    [
      3,
      1,
      4,
      6,
      5,
      2,
      9,
      7,
      8
    ]
  ],
  "editableCells": [
    {
      "row": 6,
      "col": 4
    },
    {
      "row": 1,
      "col": 0
    },
    {
      "row": 3,
      "col": 1
    },
    {
      "row": 5,
      "col": 0
    },
    {
      "row": 0,
      "col": 3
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

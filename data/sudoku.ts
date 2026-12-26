export const sudokuData = {
  "board": [
    [
      6,
      9,
      2,
      4,
      8,
      1,
      5,
      7,
      3
    ],
    [
      5,
      8,
      3,
      7,
      9,
      2,
      1,
      4,
      6
    ],
    [
      4,
      7,
      1,
      3,
      5,
      6,
      9,
      8,
      2
    ],
    [
      7,
      4,
      9,
      6,
      1,
      8,
      2,
      3,
      5
    ],
    [
      1,
      6,
      5,
      2,
      4,
      3,
      8,
      9,
      7
    ],
    [
      3,
      2,
      8,
      5,
      7,
      9,
      4,
      6,
      1
    ],
    [
      8,
      1,
      7,
      9,
      3,
      5,
      6,
      2,
      4
    ],
    [
      2,
      5,
      4,
      8,
      6,
      7,
      3,
      1,
      9
    ],
    [
      9,
      3,
      6,
      1,
      2,
      4,
      7,
      5,
      8
    ]
  ],
  "editableCells": [
    {
      "row": 1,
      "col": 0
    },
    {
      "row": 6,
      "col": 0
    },
    {
      "row": 6,
      "col": 4
    },
    {
      "row": 1,
      "col": 1
    },
    {
      "row": 1,
      "col": 5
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

export const sudokuData = {
  "board": [
    [
      6,
      2,
      4,
      9,
      3,
      7,
      8,
      1,
      5
    ],
    [
      5,
      1,
      8,
      2,
      4,
      6,
      3,
      9,
      7
    ],
    [
      7,
      3,
      9,
      1,
      8,
      5,
      2,
      6,
      4
    ],
    [
      4,
      7,
      3,
      6,
      9,
      2,
      1,
      5,
      8
    ],
    [
      1,
      5,
      6,
      8,
      7,
      4,
      9,
      2,
      3
    ],
    [
      9,
      8,
      2,
      3,
      5,
      1,
      7,
      4,
      6
    ],
    [
      3,
      9,
      1,
      5,
      6,
      8,
      4,
      7,
      2
    ],
    [
      8,
      4,
      5,
      7,
      2,
      9,
      6,
      3,
      1
    ],
    [
      2,
      6,
      7,
      4,
      1,
      3,
      5,
      8,
      9
    ]
  ],
  "editableCells": [
    {
      "row": 8,
      "col": 7
    },
    {
      "row": 7,
      "col": 7
    },
    {
      "row": 0,
      "col": 7
    },
    {
      "row": 1,
      "col": 0
    },
    {
      "row": 6,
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

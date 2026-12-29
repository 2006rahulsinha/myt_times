export const sudokuData = {
  "board": [
    [
      1,
      3,
      6,
      4,
      9,
      7,
      8,
      5,
      2
    ],
    [
      8,
      9,
      7,
      2,
      3,
      5,
      1,
      4,
      6
    ],
    [
      2,
      5,
      4,
      1,
      8,
      6,
      3,
      7,
      9
    ],
    [
      4,
      7,
      5,
      8,
      1,
      9,
      6,
      2,
      3
    ],
    [
      3,
      2,
      1,
      7,
      6,
      4,
      5,
      9,
      8
    ],
    [
      9,
      6,
      8,
      3,
      5,
      2,
      7,
      1,
      4
    ],
    [
      7,
      8,
      2,
      6,
      4,
      1,
      9,
      3,
      5
    ],
    [
      6,
      1,
      9,
      5,
      2,
      3,
      4,
      8,
      7
    ],
    [
      5,
      4,
      3,
      9,
      7,
      8,
      2,
      6,
      1
    ]
  ],
  "editableCells": [
    {
      "row": 4,
      "col": 7
    },
    {
      "row": 2,
      "col": 6
    },
    {
      "row": 5,
      "col": 6
    },
    {
      "row": 0,
      "col": 7
    },
    {
      "row": 1,
      "col": 7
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

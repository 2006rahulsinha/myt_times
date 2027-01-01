export const sudokuData = {
  "board": [
    [
      5,
      8,
      2,
      1,
      6,
      3,
      4,
      7,
      9
    ],
    [
      9,
      4,
      6,
      8,
      2,
      7,
      1,
      3,
      5
    ],
    [
      7,
      1,
      3,
      5,
      4,
      9,
      2,
      8,
      6
    ],
    [
      3,
      9,
      8,
      2,
      1,
      5,
      7,
      6,
      4
    ],
    [
      4,
      7,
      5,
      6,
      9,
      8,
      3,
      2,
      1
    ],
    [
      2,
      6,
      1,
      3,
      7,
      4,
      5,
      9,
      8
    ],
    [
      8,
      5,
      9,
      4,
      3,
      2,
      6,
      1,
      7
    ],
    [
      1,
      3,
      7,
      9,
      5,
      6,
      8,
      4,
      2
    ],
    [
      6,
      2,
      4,
      7,
      8,
      1,
      9,
      5,
      3
    ]
  ],
  "editableCells": [
    {
      "row": 7,
      "col": 5
    },
    {
      "row": 2,
      "col": 2
    },
    {
      "row": 3,
      "col": 6
    },
    {
      "row": 1,
      "col": 4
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

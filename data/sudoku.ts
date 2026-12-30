export const sudokuData = {
  "board": [
    [
      5,
      3,
      9,
      1,
      6,
      7,
      4,
      2,
      8
    ],
    [
      8,
      7,
      4,
      2,
      5,
      3,
      1,
      9,
      6
    ],
    [
      6,
      1,
      2,
      8,
      4,
      9,
      3,
      5,
      7
    ],
    [
      2,
      4,
      6,
      7,
      3,
      8,
      5,
      1,
      9
    ],
    [
      9,
      5,
      7,
      4,
      2,
      1,
      8,
      6,
      3
    ],
    [
      1,
      8,
      3,
      5,
      9,
      6,
      7,
      4,
      2
    ],
    [
      3,
      9,
      1,
      6,
      7,
      5,
      2,
      8,
      4
    ],
    [
      7,
      2,
      5,
      9,
      8,
      4,
      6,
      3,
      1
    ],
    [
      4,
      6,
      8,
      3,
      1,
      2,
      9,
      7,
      5
    ]
  ],
  "editableCells": [
    {
      "row": 0,
      "col": 8
    },
    {
      "row": 2,
      "col": 3
    },
    {
      "row": 6,
      "col": 4
    },
    {
      "row": 4,
      "col": 3
    },
    {
      "row": 6,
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

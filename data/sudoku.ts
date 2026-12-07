export const sudokuData = {
  "board": [
    [
      2,
      7,
      5,
      4,
      9,
      6,
      3,
      1,
      8
    ],
    [
      6,
      9,
      3,
      7,
      8,
      1,
      2,
      4,
      5
    ],
    [
      4,
      1,
      8,
      3,
      2,
      5,
      9,
      7,
      6
    ],
    [
      9,
      3,
      4,
      5,
      7,
      2,
      8,
      6,
      1
    ],
    [
      1,
      2,
      7,
      6,
      3,
      8,
      4,
      5,
      9
    ],
    [
      8,
      5,
      6,
      9,
      1,
      4,
      7,
      2,
      3
    ],
    [
      5,
      8,
      9,
      2,
      6,
      7,
      1,
      3,
      4
    ],
    [
      3,
      6,
      2,
      1,
      4,
      9,
      5,
      8,
      7
    ],
    [
      7,
      4,
      1,
      8,
      5,
      3,
      6,
      9,
      2
    ]
  ],
  "editableCells": [
    {
      "row": 0,
      "col": 1
    },
    {
      "row": 3,
      "col": 5
    },
    {
      "row": 1,
      "col": 6
    },
    {
      "row": 5,
      "col": 8
    },
    {
      "row": 7,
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

export const sudokuData = {
  "board": [
    [
      2,
      8,
      7,
      4,
      6,
      1,
      3,
      9,
      5
    ],
    [
      9,
      6,
      3,
      5,
      2,
      8,
      4,
      1,
      7
    ],
    [
      4,
      5,
      1,
      9,
      7,
      3,
      6,
      2,
      8
    ],
    [
      3,
      9,
      4,
      1,
      8,
      6,
      7,
      5,
      2
    ],
    [
      6,
      7,
      2,
      3,
      5,
      9,
      8,
      4,
      1
    ],
    [
      5,
      1,
      8,
      2,
      4,
      7,
      9,
      3,
      6
    ],
    [
      7,
      2,
      5,
      8,
      9,
      4,
      1,
      6,
      3
    ],
    [
      1,
      4,
      6,
      7,
      3,
      2,
      5,
      8,
      9
    ],
    [
      8,
      3,
      9,
      6,
      1,
      5,
      2,
      7,
      4
    ]
  ],
  "editableCells": [
    {
      "row": 7,
      "col": 3
    },
    {
      "row": 8,
      "col": 5
    },
    {
      "row": 4,
      "col": 8
    },
    {
      "row": 2,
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

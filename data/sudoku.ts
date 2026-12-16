export const sudokuData = {
  "board": [
    [
      3,
      2,
      8,
      7,
      9,
      4,
      5,
      6,
      1
    ],
    [
      4,
      7,
      5,
      8,
      6,
      1,
      2,
      3,
      9
    ],
    [
      9,
      6,
      1,
      3,
      2,
      5,
      7,
      4,
      8
    ],
    [
      5,
      3,
      4,
      9,
      7,
      8,
      1,
      2,
      6
    ],
    [
      2,
      9,
      7,
      4,
      1,
      6,
      3,
      8,
      5
    ],
    [
      8,
      1,
      6,
      5,
      3,
      2,
      9,
      7,
      4
    ],
    [
      1,
      5,
      2,
      6,
      8,
      3,
      4,
      9,
      7
    ],
    [
      6,
      4,
      9,
      2,
      5,
      7,
      8,
      1,
      3
    ],
    [
      7,
      8,
      3,
      1,
      4,
      9,
      6,
      5,
      2
    ]
  ],
  "editableCells": [
    {
      "row": 1,
      "col": 1
    },
    {
      "row": 8,
      "col": 6
    },
    {
      "row": 5,
      "col": 7
    },
    {
      "row": 1,
      "col": 6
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

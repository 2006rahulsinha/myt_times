export const sudokuData = {
  "board": [
    [
      7,
      3,
      1,
      4,
      8,
      6,
      9,
      5,
      2
    ],
    [
      2,
      8,
      9,
      1,
      7,
      5,
      6,
      3,
      4
    ],
    [
      4,
      5,
      6,
      2,
      9,
      3,
      1,
      7,
      8
    ],
    [
      8,
      1,
      3,
      5,
      4,
      9,
      7,
      2,
      6
    ],
    [
      5,
      6,
      4,
      3,
      2,
      7,
      8,
      9,
      1
    ],
    [
      9,
      7,
      2,
      8,
      6,
      1,
      5,
      4,
      3
    ],
    [
      3,
      2,
      7,
      6,
      5,
      8,
      4,
      1,
      9
    ],
    [
      1,
      9,
      8,
      7,
      3,
      4,
      2,
      6,
      5
    ],
    [
      6,
      4,
      5,
      9,
      1,
      2,
      3,
      8,
      7
    ]
  ],
  "editableCells": [
    {
      "row": 1,
      "col": 4
    },
    {
      "row": 1,
      "col": 0
    },
    {
      "row": 6,
      "col": 8
    },
    {
      "row": 5,
      "col": 8
    },
    {
      "row": 1,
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

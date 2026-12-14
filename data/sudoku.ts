export const sudokuData = {
  "board": [
    [
      6,
      7,
      4,
      2,
      3,
      1,
      9,
      5,
      8
    ],
    [
      5,
      3,
      9,
      7,
      8,
      4,
      6,
      1,
      2
    ],
    [
      2,
      1,
      8,
      6,
      9,
      5,
      4,
      3,
      7
    ],
    [
      3,
      2,
      1,
      9,
      6,
      8,
      7,
      4,
      5
    ],
    [
      7,
      9,
      5,
      1,
      4,
      3,
      8,
      2,
      6
    ],
    [
      4,
      8,
      6,
      5,
      7,
      2,
      1,
      9,
      3
    ],
    [
      9,
      5,
      2,
      8,
      1,
      7,
      3,
      6,
      4
    ],
    [
      8,
      6,
      3,
      4,
      5,
      9,
      2,
      7,
      1
    ],
    [
      1,
      4,
      7,
      3,
      2,
      6,
      5,
      8,
      9
    ]
  ],
  "editableCells": [
    {
      "row": 6,
      "col": 6
    },
    {
      "row": 3,
      "col": 3
    },
    {
      "row": 1,
      "col": 5
    },
    {
      "row": 8,
      "col": 8
    },
    {
      "row": 7,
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

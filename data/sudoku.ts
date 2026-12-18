export const sudokuData = {
  "board": [
    [
      4,
      2,
      8,
      5,
      6,
      7,
      9,
      3,
      1
    ],
    [
      3,
      6,
      7,
      1,
      4,
      9,
      2,
      8,
      5
    ],
    [
      1,
      5,
      9,
      3,
      8,
      2,
      6,
      4,
      7
    ],
    [
      5,
      1,
      6,
      4,
      7,
      8,
      3,
      9,
      2
    ],
    [
      8,
      9,
      2,
      6,
      1,
      3,
      5,
      7,
      4
    ],
    [
      7,
      3,
      4,
      9,
      2,
      5,
      1,
      6,
      8
    ],
    [
      2,
      4,
      5,
      7,
      9,
      6,
      8,
      1,
      3
    ],
    [
      9,
      7,
      3,
      8,
      5,
      1,
      4,
      2,
      6
    ],
    [
      6,
      8,
      1,
      2,
      3,
      4,
      7,
      5,
      9
    ]
  ],
  "editableCells": [
    {
      "row": 0,
      "col": 8
    },
    {
      "row": 8,
      "col": 1
    },
    {
      "row": 7,
      "col": 7
    },
    {
      "row": 4,
      "col": 3
    },
    {
      "row": 5,
      "col": 2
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

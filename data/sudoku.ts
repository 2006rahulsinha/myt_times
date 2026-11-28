export const sudokuData = {
  "board": [
    [
      6,
      4,
      3,
      1,
      2,
      8,
      5,
      9,
      7
    ],
    [
      9,
      2,
      7,
      6,
      5,
      4,
      1,
      3,
      8
    ],
    [
      8,
      1,
      5,
      3,
      7,
      9,
      4,
      2,
      6
    ],
    [
      2,
      3,
      4,
      5,
      1,
      6,
      8,
      7,
      9
    ],
    [
      5,
      7,
      6,
      8,
      9,
      3,
      2,
      1,
      4
    ],
    [
      1,
      9,
      8,
      7,
      4,
      2,
      3,
      6,
      5
    ],
    [
      7,
      6,
      1,
      4,
      3,
      5,
      9,
      8,
      2
    ],
    [
      4,
      8,
      2,
      9,
      6,
      1,
      7,
      5,
      3
    ],
    [
      3,
      5,
      9,
      2,
      8,
      7,
      6,
      4,
      1
    ]
  ],
  "editableCells": [
    {
      "row": 0,
      "col": 2
    },
    {
      "row": 5,
      "col": 0
    },
    {
      "row": 7,
      "col": 6
    },
    {
      "row": 3,
      "col": 7
    },
    {
      "row": 4,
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

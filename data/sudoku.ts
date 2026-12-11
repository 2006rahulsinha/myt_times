export const sudokuData = {
  "board": [
    [
      5,
      8,
      2,
      4,
      9,
      1,
      7,
      3,
      6
    ],
    [
      4,
      9,
      6,
      7,
      3,
      5,
      1,
      2,
      8
    ],
    [
      7,
      3,
      1,
      2,
      6,
      8,
      9,
      5,
      4
    ],
    [
      6,
      5,
      9,
      8,
      1,
      2,
      3,
      4,
      7
    ],
    [
      2,
      4,
      3,
      6,
      7,
      9,
      5,
      8,
      1
    ],
    [
      8,
      1,
      7,
      3,
      5,
      4,
      6,
      9,
      2
    ],
    [
      3,
      6,
      4,
      9,
      2,
      7,
      8,
      1,
      5
    ],
    [
      1,
      7,
      8,
      5,
      4,
      3,
      2,
      6,
      9
    ],
    [
      9,
      2,
      5,
      1,
      8,
      6,
      4,
      7,
      3
    ]
  ],
  "editableCells": [
    {
      "row": 6,
      "col": 3
    },
    {
      "row": 0,
      "col": 4
    },
    {
      "row": 7,
      "col": 3
    },
    {
      "row": 1,
      "col": 1
    },
    {
      "row": 5,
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

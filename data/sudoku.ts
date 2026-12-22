export const sudokuData = {
  "board": [
    [
      4,
      9,
      2,
      3,
      5,
      8,
      7,
      1,
      6
    ],
    [
      5,
      8,
      7,
      9,
      1,
      6,
      4,
      3,
      2
    ],
    [
      3,
      1,
      6,
      2,
      7,
      4,
      9,
      5,
      8
    ],
    [
      7,
      2,
      3,
      6,
      8,
      9,
      5,
      4,
      1
    ],
    [
      6,
      4,
      1,
      5,
      3,
      2,
      8,
      7,
      9
    ],
    [
      9,
      5,
      8,
      7,
      4,
      1,
      6,
      2,
      3
    ],
    [
      2,
      3,
      4,
      8,
      6,
      5,
      1,
      9,
      7
    ],
    [
      1,
      6,
      9,
      4,
      2,
      7,
      3,
      8,
      5
    ],
    [
      8,
      7,
      5,
      1,
      9,
      3,
      2,
      6,
      4
    ]
  ],
  "editableCells": [
    {
      "row": 1,
      "col": 8
    },
    {
      "row": 4,
      "col": 7
    },
    {
      "row": 5,
      "col": 3
    },
    {
      "row": 6,
      "col": 0
    },
    {
      "row": 0,
      "col": 7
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

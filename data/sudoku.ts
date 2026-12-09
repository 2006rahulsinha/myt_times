export const sudokuData = {
  "board": [
    [
      9,
      1,
      6,
      3,
      8,
      4,
      2,
      5,
      7
    ],
    [
      7,
      5,
      8,
      2,
      1,
      6,
      9,
      4,
      3
    ],
    [
      2,
      3,
      4,
      9,
      7,
      5,
      8,
      6,
      1
    ],
    [
      8,
      7,
      1,
      4,
      2,
      9,
      6,
      3,
      5
    ],
    [
      3,
      2,
      5,
      1,
      6,
      8,
      7,
      9,
      4
    ],
    [
      4,
      6,
      9,
      7,
      5,
      3,
      1,
      2,
      8
    ],
    [
      6,
      8,
      3,
      5,
      9,
      1,
      4,
      7,
      2
    ],
    [
      5,
      9,
      2,
      8,
      4,
      7,
      3,
      1,
      6
    ],
    [
      1,
      4,
      7,
      6,
      3,
      2,
      5,
      8,
      9
    ]
  ],
  "editableCells": [
    {
      "row": 4,
      "col": 3
    },
    {
      "row": 4,
      "col": 5
    },
    {
      "row": 6,
      "col": 5
    },
    {
      "row": 6,
      "col": 4
    },
    {
      "row": 3,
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

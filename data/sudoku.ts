export const sudokuData = {
  "board": [
    [
      2,
      5,
      7,
      9,
      8,
      4,
      6,
      3,
      1
    ],
    [
      6,
      9,
      4,
      2,
      3,
      1,
      8,
      7,
      5
    ],
    [
      1,
      8,
      3,
      7,
      6,
      5,
      2,
      4,
      9
    ],
    [
      7,
      4,
      6,
      5,
      1,
      8,
      9,
      2,
      3
    ],
    [
      5,
      2,
      9,
      4,
      7,
      3,
      1,
      8,
      6
    ],
    [
      8,
      3,
      1,
      6,
      2,
      9,
      4,
      5,
      7
    ],
    [
      3,
      7,
      2,
      1,
      4,
      6,
      5,
      9,
      8
    ],
    [
      4,
      6,
      5,
      8,
      9,
      7,
      3,
      1,
      2
    ],
    [
      9,
      1,
      8,
      3,
      5,
      2,
      7,
      6,
      4
    ]
  ],
  "editableCells": [
    {
      "row": 3,
      "col": 7
    },
    {
      "row": 5,
      "col": 6
    },
    {
      "row": 3,
      "col": 4
    },
    {
      "row": 3,
      "col": 6
    },
    {
      "row": 6,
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

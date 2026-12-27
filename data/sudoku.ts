export const sudokuData = {
  "board": [
    [
      9,
      4,
      1,
      3,
      6,
      2,
      7,
      8,
      5
    ],
    [
      5,
      8,
      7,
      1,
      4,
      9,
      6,
      2,
      3
    ],
    [
      3,
      6,
      2,
      8,
      5,
      7,
      4,
      1,
      9
    ],
    [
      8,
      1,
      3,
      4,
      9,
      6,
      2,
      5,
      7
    ],
    [
      6,
      7,
      4,
      2,
      8,
      5,
      9,
      3,
      1
    ],
    [
      2,
      5,
      9,
      7,
      1,
      3,
      8,
      6,
      4
    ],
    [
      1,
      9,
      6,
      5,
      7,
      8,
      3,
      4,
      2
    ],
    [
      7,
      2,
      5,
      6,
      3,
      4,
      1,
      9,
      8
    ],
    [
      4,
      3,
      8,
      9,
      2,
      1,
      5,
      7,
      6
    ]
  ],
  "editableCells": [
    {
      "row": 7,
      "col": 6
    },
    {
      "row": 1,
      "col": 7
    },
    {
      "row": 6,
      "col": 4
    },
    {
      "row": 5,
      "col": 0
    },
    {
      "row": 4,
      "col": 5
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

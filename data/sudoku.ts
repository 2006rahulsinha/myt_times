export const sudokuData = {
  "board": [
    [
      9,
      4,
      3,
      8,
      1,
      6,
      2,
      7,
      5
    ],
    [
      2,
      5,
      8,
      7,
      4,
      9,
      6,
      3,
      1
    ],
    [
      6,
      7,
      1,
      3,
      5,
      2,
      9,
      8,
      4
    ],
    [
      8,
      1,
      6,
      5,
      2,
      3,
      7,
      4,
      9
    ],
    [
      5,
      2,
      9,
      1,
      7,
      4,
      3,
      6,
      8
    ],
    [
      4,
      3,
      7,
      9,
      6,
      8,
      1,
      5,
      2
    ],
    [
      1,
      9,
      5,
      6,
      8,
      7,
      4,
      2,
      3
    ],
    [
      7,
      8,
      4,
      2,
      3,
      1,
      5,
      9,
      6
    ],
    [
      3,
      6,
      2,
      4,
      9,
      5,
      8,
      1,
      7
    ]
  ],
  "editableCells": [
    {
      "row": 3,
      "col": 1
    },
    {
      "row": 7,
      "col": 5
    },
    {
      "row": 7,
      "col": 4
    },
    {
      "row": 7,
      "col": 7
    },
    {
      "row": 5,
      "col": 8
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

export const sudokuData = {
  "board": [
    [
      8,
      6,
      2,
      9,
      1,
      4,
      7,
      5,
      3
    ],
    [
      5,
      3,
      4,
      6,
      2,
      7,
      8,
      9,
      1
    ],
    [
      9,
      1,
      7,
      8,
      5,
      3,
      6,
      2,
      4
    ],
    [
      6,
      2,
      9,
      7,
      4,
      1,
      3,
      8,
      5
    ],
    [
      1,
      5,
      3,
      2,
      8,
      9,
      4,
      6,
      7
    ],
    [
      7,
      4,
      8,
      3,
      6,
      5,
      9,
      1,
      2
    ],
    [
      4,
      7,
      1,
      5,
      9,
      8,
      2,
      3,
      6
    ],
    [
      2,
      9,
      5,
      4,
      3,
      6,
      1,
      7,
      8
    ],
    [
      3,
      8,
      6,
      1,
      7,
      2,
      5,
      4,
      9
    ]
  ],
  "editableCells": [
    {
      "row": 7,
      "col": 1
    },
    {
      "row": 8,
      "col": 5
    },
    {
      "row": 4,
      "col": 8
    },
    {
      "row": 1,
      "col": 3
    },
    {
      "row": 5,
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

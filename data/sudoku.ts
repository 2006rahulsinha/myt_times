export const sudokuData = {
  "board": [
    [
      2,
      7,
      1,
      6,
      4,
      5,
      8,
      9,
      3
    ],
    [
      4,
      9,
      8,
      7,
      1,
      3,
      6,
      5,
      2
    ],
    [
      5,
      3,
      6,
      2,
      9,
      8,
      4,
      7,
      1
    ],
    [
      1,
      6,
      5,
      9,
      8,
      4,
      2,
      3,
      7
    ],
    [
      9,
      4,
      2,
      3,
      7,
      6,
      5,
      1,
      8
    ],
    [
      3,
      8,
      7,
      5,
      2,
      1,
      9,
      6,
      4
    ],
    [
      8,
      1,
      3,
      4,
      6,
      9,
      7,
      2,
      5
    ],
    [
      7,
      5,
      9,
      8,
      3,
      2,
      1,
      4,
      6
    ],
    [
      6,
      2,
      4,
      1,
      5,
      7,
      3,
      8,
      9
    ]
  ],
  "editableCells": [
    {
      "row": 8,
      "col": 6
    },
    {
      "row": 7,
      "col": 8
    },
    {
      "row": 1,
      "col": 4
    },
    {
      "row": 5,
      "col": 3
    },
    {
      "row": 5,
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

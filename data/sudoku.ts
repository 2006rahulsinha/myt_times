export const sudokuData = {
  "board": [
    [
      9,
      4,
      2,
      5,
      7,
      3,
      1,
      8,
      6
    ],
    [
      7,
      3,
      5,
      6,
      8,
      1,
      9,
      2,
      4
    ],
    [
      6,
      1,
      8,
      2,
      9,
      4,
      5,
      3,
      7
    ],
    [
      4,
      8,
      3,
      1,
      5,
      6,
      2,
      7,
      9
    ],
    [
      1,
      7,
      9,
      8,
      3,
      2,
      4,
      6,
      5
    ],
    [
      5,
      2,
      6,
      7,
      4,
      9,
      8,
      1,
      3
    ],
    [
      3,
      5,
      7,
      4,
      1,
      8,
      6,
      9,
      2
    ],
    [
      8,
      6,
      4,
      9,
      2,
      7,
      3,
      5,
      1
    ],
    [
      2,
      9,
      1,
      3,
      6,
      5,
      7,
      4,
      8
    ]
  ],
  "editableCells": [
    {
      "row": 6,
      "col": 4
    },
    {
      "row": 4,
      "col": 8
    },
    {
      "row": 4,
      "col": 7
    },
    {
      "row": 7,
      "col": 3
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

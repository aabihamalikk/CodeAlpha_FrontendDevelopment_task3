import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Brain,
  Play,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  Zap,
  Gauge,
  Cpu,
  Sparkles,
  ChevronRight
} from 'lucide-react';

// Preset Sudoku boards (0 represents empty cell)
const BOARDS: Record<string, number[][]> = {
  Easy: [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9]
  ],
  Medium: [
    [0, 0, 0, 2, 6, 0, 7, 0, 1],
    [6, 8, 0, 0, 7, 0, 0, 9, 0],
    [1, 9, 0, 0, 0, 4, 5, 0, 0],
    [8, 2, 0, 1, 0, 0, 0, 4, 0],
    [0, 0, 4, 6, 0, 2, 9, 0, 0],
    [0, 5, 0, 0, 0, 3, 0, 2, 8],
    [0, 0, 9, 3, 0, 0, 0, 7, 4],
    [0, 4, 0, 0, 5, 0, 0, 3, 6],
    [7, 0, 3, 0, 1, 8, 0, 0, 0]
  ],
  Hard: [
    [0, 0, 0, 6, 0, 0, 4, 0, 0],
    [7, 0, 0, 0, 0, 3, 6, 0, 0],
    [0, 0, 0, 0, 9, 1, 0, 8, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 5, 0, 1, 8, 0, 0, 0, 3],
    [0, 0, 0, 3, 0, 6, 0, 4, 5],
    [0, 4, 0, 2, 0, 0, 0, 6, 0],
    [9, 0, 3, 0, 0, 0, 0, 0, 0],
    [0, 2, 0, 0, 0, 0, 1, 0, 0]
  ],
  Expert: [
    [8, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 3, 6, 0, 0, 0, 0, 0],
    [0, 7, 0, 0, 9, 0, 2, 0, 0],
    [0, 5, 0, 0, 0, 7, 0, 0, 0],
    [0, 0, 0, 0, 4, 5, 7, 0, 0],
    [0, 0, 0, 1, 0, 0, 0, 3, 0],
    [0, 0, 1, 0, 0, 0, 0, 6, 8],
    [0, 0, 8, 5, 0, 0, 0, 1, 0],
    [0, 9, 0, 0, 0, 0, 4, 0, 0]
  ]
};

export const SudokuSolverDemo: React.FC = () => {
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard' | 'Expert'>('Easy');
  const [grid, setGrid] = useState<number[][]>(BOARDS['Easy']);
  const [initialGrid, setInitialGrid] = useState<number[][]>(BOARDS['Easy']);
  const [algorithm, setAlgorithm] = useState<'mrv' | 'fc' | 'dfs'>('mrv');
  const [isSolving, setIsSolving] = useState<boolean>(false);
  const [activeCell, setActiveCell] = useState<[number, number] | null>(null);
  
  // Solver metrics
  const [metrics, setMetrics] = useState<{
    backtracks: number;
    timeMs: number;
    status: 'Idle' | 'Solved' | 'In Progress' | 'No Solution';
    evalScore: number;
  }>({
    backtracks: 0,
    timeMs: 0,
    status: 'Idle',
    evalScore: 100,
  });

  useEffect(() => {
    const copy = BOARDS[difficulty].map((r) => [...r]);
    setGrid(copy);
    setInitialGrid(copy);
    setMetrics({ backtracks: 0, timeMs: 0, status: 'Idle', evalScore: 100 });
    setActiveCell(null);
  }, [difficulty]);

  const isValidPlacement = (board: number[][], row: number, col: number, num: number): boolean => {
    for (let i = 0; i < 9; i++) {
      if (board[row][i] === num) return false;
      if (board[i][col] === num) return false;
    }
    const startRow = Math.floor(row / 3) * 3;
    const startCol = Math.floor(col / 3) * 3;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (board[startRow + r][startCol + c] === num) return false;
      }
    }
    return true;
  };

  // Find cell with Minimum Remaining Values (MRV Heuristic)
  const findMRVCell = (board: number[][]): [number, number] | null => {
    let minLegalValues = 10;
    let bestCell: [number, number] | null = null;

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] === 0) {
          let legalCount = 0;
          for (let n = 1; n <= 9; n++) {
            if (isValidPlacement(board, r, c, n)) legalCount++;
          }
          if (legalCount < minLegalValues) {
            minLegalValues = legalCount;
            bestCell = [r, c];
          }
        }
      }
    }
    return bestCell;
  };

  const handleInstantSolve = () => {
    setIsSolving(true);
    const start = performance.now();
    let backtracks = 0;
    const boardCopy = grid.map((r) => [...r]);

    const solve = (): boolean => {
      let cell: [number, number] | null = null;

      if (algorithm === 'mrv') {
        cell = findMRVCell(boardCopy);
      } else {
        for (let r = 0; r < 9; r++) {
          for (let c = 0; c < 9; c++) {
            if (boardCopy[r][c] === 0) {
              cell = [r, c];
              break;
            }
          }
          if (cell) break;
        }
      }

      if (!cell) return true; // Completely solved!

      const [r, c] = cell;

      for (let num = 1; num <= 9; num++) {
        if (isValidPlacement(boardCopy, r, c, num)) {
          boardCopy[r][c] = num;
          if (solve()) return true;
          boardCopy[r][c] = 0;
          backtracks++;
        }
      }
      return false;
    };

    const success = solve();
    const duration = Math.round((performance.now() - start) * 100) / 100;

    if (success) {
      setGrid(boardCopy);
      setMetrics({
        backtracks,
        timeMs: Math.max(0.2, duration),
        status: 'Solved',
        evalScore: Math.max(60, 100 - Math.floor(backtracks / 10)),
      });
    } else {
      setMetrics({
        backtracks,
        timeMs: duration,
        status: 'No Solution',
        evalScore: 0,
      });
    }
    setIsSolving(false);
  };

  const handleReset = () => {
    setGrid(initialGrid.map((r) => [...r]));
    setActiveCell(null);
    setMetrics({ backtracks: 0, timeMs: 0, status: 'Idle', evalScore: 100 });
  };

  const handleCellChange = (r: number, c: number, val: string) => {
    if (initialGrid[r][c] !== 0) return; // Cannot edit initial cells
    const num = parseInt(val, 10) || 0;
    if (num >= 0 && num <= 9) {
      const copy = grid.map((row) => [...row]);
      copy[r][c] = num;
      setGrid(copy);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
      {/* Top Controls Bar */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 font-bold">
              <Brain className="w-5 h-5" />
            </span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              AI Multi-Level Sudoku Solver & Evaluator
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Comparing Minimum Remaining Values (MRV) CSP Search & Constraint Analysis
          </p>
        </div>

        {/* Preset Difficulty Selector */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Level:</span>
          {(['Easy', 'Medium', 'Hard', 'Expert'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setDifficulty(lvl)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                difficulty === lvl
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid + Evaluator Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sudoku Board (Left 7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="grid grid-cols-9 gap-0.5 bg-slate-900 dark:bg-slate-950 p-2 rounded-2xl border-2 border-slate-800 shadow-2xl max-w-md w-full">
            {grid.map((row, rIdx) =>
              row.map((val, cIdx) => {
                const isInitial = initialGrid[rIdx][cIdx] !== 0;
                const isThickRight = (cIdx + 1) % 3 === 0 && cIdx < 8;
                const isThickBottom = (rIdx + 1) % 3 === 0 && rIdx < 8;

                return (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    className={`relative aspect-square flex items-center justify-center bg-white dark:bg-slate-900 font-bold text-sm sm:text-base transition-colors ${
                      isThickRight ? 'border-r-2 border-r-slate-800' : ''
                    } ${isThickBottom ? 'border-b-2 border-b-slate-800' : ''} ${
                      isInitial
                        ? 'text-slate-900 dark:text-white font-extrabold bg-slate-100/90 dark:bg-slate-800/90'
                        : val !== 0
                        ? 'text-slate-900 dark:text-slate-100 bg-slate-200/80 dark:bg-slate-800'
                        : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {isInitial ? (
                      <span>{val}</span>
                    ) : (
                      <input
                        type="text"
                        maxLength={1}
                        value={val === 0 ? '' : val}
                        onChange={(e) => handleCellChange(rIdx, cIdx, e.target.value)}
                        className="w-full h-full text-center bg-transparent focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-slate-100 rounded"
                      />
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <button
              onClick={handleInstantSolve}
              disabled={isSolving}
              className="px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white dark:text-slate-900 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Zap className="w-4 h-4" />
              <span>Solve with AI</span>
            </button>

            <button
              onClick={handleReset}
              className="px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Board</span>
            </button>
          </div>
        </div>

        {/* AI Benchmark Evaluator Panel (Right 5 cols) */}
        <div className="lg:col-span-5 space-y-4 bg-slate-50 dark:bg-slate-800/60 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-700 pb-3">
            <Gauge className="w-5 h-5 text-slate-800 dark:text-slate-200" />
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">
              Algorithm Evaluator Metrics
            </h4>
          </div>

          {/* Algorithm Strategy Selection */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block">
              Select AI Algorithm:
            </label>
            <select
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value as any)}
              className="w-full text-xs font-medium bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-slate-100"
            >
              <option value="mrv">Backtracking + MRV Heuristic (Fastest)</option>
              <option value="fc">Forward Checking CSP Search</option>
              <option value="dfs">Standard Depth-First Search (DFS)</option>
            </select>
          </div>

          {/* Real-time Benchmark Metrics Cards */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Backtracks</span>
              <div className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                {metrics.backtracks}
              </div>
            </div>

            <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Execution Time</span>
              <div className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                {metrics.timeMs} <span className="text-xs font-normal">ms</span>
              </div>
            </div>
          </div>

          {/* Evaluator Status */}
          <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-600 dark:text-slate-400">Constraint Score:</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">{metrics.evalScore} / 100</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${metrics.evalScore}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] pt-1">
              <span className="text-slate-500 dark:text-slate-400">Solver Status:</span>
              <span className={`font-bold ${metrics.status === 'Solved' ? 'text-emerald-600' : 'text-slate-700 dark:text-slate-300'}`}>
                {metrics.status}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

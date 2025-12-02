# Advent of Code 2025

My solutions for [Advent of Code 2025](https://adventofcode.com/2025) written in TypeScript using Deno.

## Setup

Requires [Deno](https://deno.land/) to be installed.

## Project Structure

```
├── utils.ts          # Shared utilities (input loading, transformations)
├── day1/
│   ├── main.ts       # Day 1 solution
│   ├── test.ts       # Day 1 tests
│   ├── example.txt   # Example input
│   └── input.txt     # Puzzle input
├── day2/
│   └── ...           # Same structure
├── dayX/
│   └── ...           # Same structure
└── deno.json         # Deno configuration and tasks
```

## Running Solutions

Run a specific day's solution:

```sh
deno task day1
deno task day2
deno task dayX
```

Run tests:

```sh
deno task test        # All tests (watch mode)
deno task day1:test   # Day 1 tests only
deno task day2:test   # Day 2 tests only
deno task dayX:test   # Day X tests only
```

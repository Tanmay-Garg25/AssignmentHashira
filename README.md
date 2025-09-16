# Polynomial Solver using Lagrange Interpolation

This project implements a polynomial solver that can find the secret coefficient (constant term) of a polynomial using Lagrange interpolation with points encoded in different bases.

## Problem Description

Given a polynomial of degree `m`, we have `n` points where:
- `k = m + 1` is the minimum number of points needed to reconstruct the polynomial
- Each point is given as `(x, y)` where `y` is encoded in a specific base
- The goal is to find the secret coefficient `C` (constant term) of the polynomial

## How it Works

1. **Read JSON Input**: Parse test cases from JSON files containing encoded points
2. **Decode Values**: Convert Y values from their respective bases to decimal
3. **Lagrange Interpolation**: Use the first `k` points to reconstruct the polynomial and find the constant term

## Usage

```bash
# Run the solver on all test cases
npm start

# Or directly with Node.js
node solver.js
```

## Input Format

The JSON file should contain:
- `keys.n`: Total number of roots provided
- `keys.k`: Minimum number of roots required (k = m + 1)
- Root objects with keys as x-values and objects containing `base` and `value`

Example:
```json
{
    "keys": {
        "n": 4,
        "k": 3
    },
    "1": {
        "base": "10",
        "value": "4"
    },
    "2": {
        "base": "2",
        "value": "111"
    }
}
```

## Output

The solver will:
1. Display each decoded point
2. Show the total number of points found
3. Calculate and display the secret coefficient `C`

## Test Cases

- `testcase1.json`: Simple test case with 4 points, k=3
- `testcase2.json`: Complex test case with 10 points, k=7

## Mathematical Background

The solver uses Lagrange interpolation to reconstruct the polynomial:

```
P(x) = Σ(y_i * L_i(x))
```

Where `L_i(x)` are the Lagrange basis polynomials. The secret coefficient `C` is `P(0)`.

## Requirements

- Node.js (version 12 or higher)
- No external dependencies required 
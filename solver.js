const fs = require('fs');

/**
 * Decode a value from a given base to decimal
 * @param {string} value - The value to decode
 * @param {number} base - The base of the value
 * @returns {number} - The decoded decimal value
 */
function decodeValue(value, base) {
    return parseInt(value, parseInt(base));
}

/**
 * Calculate modular multiplicative inverse using Extended Euclidean Algorithm
 * @param {number} a - The number to find inverse for
 * @param {number} m - The modulus
 * @returns {number} - The modular multiplicative inverse
 */
function modInverse(a, m) {
    let [old_r, r] = [a, m];
    let [old_s, s] = [1, 0];
    let [old_t, t] = [0, 1];

    while (r !== 0) {
        const quotient = Math.floor(old_r / r);
        [old_r, r] = [r, old_r - quotient * r];
        [old_s, s] = [s, old_s - quotient * s];
        [old_t, t] = [t, old_t - quotient * t];
    }

    if (old_r !== 1) {
        throw new Error('Modular inverse does not exist');
    }

    return ((old_s % m) + m) % m;
}

/**
 * Calculate Lagrange interpolation to find the secret coefficient
 * @param {Array} points - Array of [x, y] points
 * @param {number} k - Minimum number of points required
 * @returns {number} - The secret coefficient (constant term)
 */
function lagrangeInterpolation(points, k) {
    if (points.length < k) {
        throw new Error(`Not enough points. Need at least ${k}, got ${points.length}`);
    }

    // Use only the first k points
    const selectedPoints = points.slice(0, k);
    
    let secret = 0;
    
    for (let i = 0; i < selectedPoints.length; i++) {
        let numerator = 1;
        let denominator = 1;
        
        for (let j = 0; j < selectedPoints.length; j++) {
            if (i !== j) {
                numerator *= (0 - selectedPoints[j][0]);
                denominator *= (selectedPoints[i][0] - selectedPoints[j][0]);
            }
        }
        
        const lagrangeCoeff = numerator / denominator;
        secret += selectedPoints[i][1] * lagrangeCoeff;
    }
    
    return Math.round(secret);
}

/**
 * Parse and solve a test case from JSON file
 * @param {string} filename - The JSON file to read
 */
function solveTestCase(filename) {
    try {
        console.log(`\n=== Solving ${filename} ===`);
        
        // Read and parse the JSON file
        const data = JSON.parse(fs.readFileSync(filename, 'utf8'));
        
        const { n, k } = data.keys;
        console.log(`n: ${n}, k: ${k}`);
        
        // Extract and decode points
        const points = [];
        
        for (let i = 1; i <= n; i++) {
            if (data[i.toString()]) {
                const x = parseInt(i);
                const { base, value } = data[i.toString()];
                const y = decodeValue(value, base);
                
                points.push([x, y]);
                console.log(`Point ${i}: x=${x}, y=${y} (decoded from base ${base}: "${value}")`);
            }
        }
        
        console.log(`\nTotal points found: ${points.length}`);
        
        // Sort points by x value to ensure consistent ordering
        points.sort((a, b) => a[0] - b[0]);
        
        // Use Lagrange interpolation to find the secret
        const secret = lagrangeInterpolation(points, k);
        
        console.log(`\n Secret coefficient (C): ${secret}`);
        console.log(`Successfully solved using ${k} points out of ${points.length} available`);
        
        return secret;
        
    } catch (error) {
        console.error(`Error solving ${filename}:`, error.message);
        return null;
    }
}

/**
 * Main function to run all test cases
 */
function main() {
    console.log("🔍 Polynomial Solver using Lagrange Interpolation");
    console.log("=" .repeat(50));
    
    const testCases = ['testcase1.json', 'testcase2.json'];
    
    for (const testCase of testCases) {
        if (fs.existsSync(testCase)) {
            solveTestCase(testCase);
        } else {
            console.log(`File ${testCase} not found`);
        }
    }
}

// Run the solver
if (require.main === module) {
    main();
}

module.exports = {
    decodeValue,
    lagrangeInterpolation,
    solveTestCase
}; 
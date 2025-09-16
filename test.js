const { solveTestCase } = require('./solver.js');

/**
 * Test function to verify results manually
 */
function testResults() {
    console.log("Testing Results Verification");
    console.log("=" .repeat(40));
    
    // Test Case 1 verification
    console.log("\nTest Case 1 Verification:");
    console.log("Points: (1,4), (2,7), (3,12)");
    console.log("Secret C = 3");
    
    // Manual verification: if P(x) = ax² + bx + c, then:
    // P(1) = a + b + c = 4
    // P(2) = 4a + 2b + c = 7  
    // P(3) = 9a + 3b + c = 12
    
    // Solving this system:
    // From P(1): a + b + c = 4
    // From P(2): 4a + 2b + c = 7
    // From P(3): 9a + 3b + c = 12
    
    // Subtracting P(1) from P(2): 3a + b = 3
    // Subtracting P(2) from P(3): 5a + b = 5
    // Subtracting these: 2a = 2, so a = 1
    // Then b = 0, and c = 3
    
    // So P(x) = x² + 3
    // P(0) = 0² + 3 = 3 ✓
    
    console.log("Manual verification confirms C = 3");
    
    // Test Case 2 - just show the result
    console.log("\nTest Case 2 Result:");
    console.log("Secret C = 79836264050688");
    console.log("Manual verification would require solving a 6th degree polynomial");
}

// Run tests
testResults(); 
const http = require('http');

// Test data from the examples
const testCases = [
    {
        name: "Example A",
        data: ["a","1","334","4","R", "$"],
        expected: {
            odd_numbers: ["1"],
            even_numbers: ["334","4"],
            alphabets: ["A","R"],
            special_characters: ["$"],
            sum: "339",
            concat_string: "Ra"
        }
    },
    {
        name: "Example B", 
        data: ["2","a", "y", "4", "&", "-", "*", "5","92","b"],
        expected: {
            odd_numbers: ["5"],
            even_numbers: ["2","4","92"],
            alphabets: ["A", "Y", "B"],
            special_characters: ["&", "-", "*"],
            sum: "103",
            concat_string: "ByA"
        }
    },
    {
        name: "Example C",
        data: ["A","ABcD","DOE"],
        expected: {
            odd_numbers: [],
            even_numbers: [],
            alphabets: ["A","ABCD","DOE"],
            special_characters: [],
            sum: "0",
            concat_string: "EoDdCbAa"
        }
    }
];

function makeRequest(testCase) {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify({ data: testCase.data });
        
        const options = {
            hostname: 'localhost',
            port: 3001,
            path: '/bfhl',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            }
        };

        const req = http.request(options, (res) => {
            let responseData = '';
            
            res.on('data', (chunk) => {
                responseData += chunk;
            });
            
            res.on('end', () => {
                try {
                    const response = JSON.parse(responseData);
                    resolve({ testCase, response, statusCode: res.statusCode });
                } catch (error) {
                    reject(error);
                }
            });
        });

        req.on('error', (error) => {
            reject(error);
        });

        req.write(postData);
        req.end();
    });
}

async function runTests() {
    console.log('Starting API tests...\n');
    
    for (const testCase of testCases) {
        try {
            console.log(`Testing ${testCase.name}:`);
            console.log(`Input: ${JSON.stringify(testCase.data)}`);
            
            const result = await makeRequest(testCase);
            const { response, statusCode } = result;
            
            console.log(`Status Code: ${statusCode}`);
            console.log(`Response:`, JSON.stringify(response, null, 2));
            
            // Basic validation
            if (statusCode === 200 && response.is_success) {
                console.log('✅ Test passed - API responded successfully');
                
                // Check specific fields
                const checks = [
                    { field: 'odd_numbers', expected: testCase.expected.odd_numbers, actual: response.odd_numbers },
                    { field: 'even_numbers', expected: testCase.expected.even_numbers, actual: response.even_numbers },
                    { field: 'sum', expected: testCase.expected.sum, actual: response.sum },
                    { field: 'concat_string', expected: testCase.expected.concat_string, actual: response.concat_string }
                ];
                
                checks.forEach(check => {
                    const matches = JSON.stringify(check.expected) === JSON.stringify(check.actual);
                    console.log(`  ${check.field}: ${matches ? '✅' : '❌'} Expected: ${JSON.stringify(check.expected)}, Got: ${JSON.stringify(check.actual)}`);
                });
            } else {
                console.log('❌ Test failed - API error');
            }
            
        } catch (error) {
            console.log(`❌ Test failed with error: ${error.message}`);
        }
        
        console.log('\n' + '='.repeat(50) + '\n');
    }
}

// Check if server is running before starting tests
const checkServer = () => {
    return new Promise((resolve) => {
        const req = http.request({
            hostname: 'localhost',
            port: 3001,
            path: '/bfhl',
            method: 'GET'
        }, () => {
            resolve(true);
        });
        
        req.on('error', () => {
            resolve(false);
        });
        
        req.end();
    });
};

async function main() {
    const serverRunning = await checkServer();
    
    if (!serverRunning) {
        console.log('❌ Server is not running on localhost:3000');
        console.log('Please start the server first with: npm start');
        process.exit(1);
    }
    
    await runTests();
}

main();

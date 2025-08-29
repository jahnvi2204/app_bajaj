const https = require('https');
const http = require('http');

// Test the API with Example A
const testData = {
    data: ["a","1","334","4","R", "$"]
};

const postData = JSON.stringify(testData);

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

console.log('Testing API with Example A data...');
console.log('Input:', JSON.stringify(testData));

const req = http.request(options, (res) => {
    console.log(`Status Code: ${res.statusCode}`);
    
    let responseData = '';
    
    res.on('data', (chunk) => {
        responseData += chunk;
    });
    
    res.on('end', () => {
        try {
            const response = JSON.parse(responseData);
            console.log('\nResponse:');
            console.log(JSON.stringify(response, null, 2));
            
            // Validate expected results for Example A
            if (response.is_success) {
                console.log('\n✅ API responded successfully');
                
                const expectedResults = {
                    odd_numbers: ["1"],
                    even_numbers: ["334","4"], 
                    sum: "339"
                };
                
                const oddMatch = JSON.stringify(response.odd_numbers) === JSON.stringify(expectedResults.odd_numbers);
                const evenMatch = JSON.stringify(response.even_numbers) === JSON.stringify(expectedResults.even_numbers);
                const sumMatch = response.sum === expectedResults.sum;
                
                console.log(`Odd numbers: ${oddMatch ? '✅' : '❌'} Expected: ${JSON.stringify(expectedResults.odd_numbers)}, Got: ${JSON.stringify(response.odd_numbers)}`);
                console.log(`Even numbers: ${evenMatch ? '✅' : '❌'} Expected: ${JSON.stringify(expectedResults.even_numbers)}, Got: ${JSON.stringify(response.even_numbers)}`);
                console.log(`Sum: ${sumMatch ? '✅' : '❌'} Expected: ${expectedResults.sum}, Got: ${response.sum}`);
                
                if (oddMatch && evenMatch && sumMatch) {
                    console.log('\n🎉 All basic tests passed!');
                }
            } else {
                console.log('❌ API returned error');
            }
        } catch (error) {
            console.log('❌ Failed to parse response:', error.message);
        }
    });
});

req.on('error', (error) => {
    console.log('❌ Request failed:', error.message);
});

req.write(postData);
req.end();

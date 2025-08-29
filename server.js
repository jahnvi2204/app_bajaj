const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Your personal details - UPDATE THESE WITH YOUR ACTUAL DETAILS
const USER_INFO = {
    full_name: "jahnvi saxena", // Replace with your actual name in lowercase
    birth_date: "02012005", // Replace with your actual birth date in ddmmyyyy format
    email: "saxenajahnvi7@gmail.com", // Replace with your actual email
    roll_number: "22BCE10086" // Replace with your actual roll number
};

// Helper function to categorize input data
function processData(inputData) {
    const result = {
        odd_numbers: [],
        even_numbers: [],
        alphabets: [],
        special_characters: [],
        sum: 0
    };

    let alphabetChars = [];

    inputData.forEach(item => {
        const str = String(item);

        // Check if it's a number
        if (/^\d+$/.test(str)) {
            const num = parseInt(str);
            result.sum += num;
            
            if (num % 2 === 0) {
                result.even_numbers.push(str);
            } else {
                result.odd_numbers.push(str);
            }
        }
        // Check if it's alphabetic
        else if (/^[a-zA-Z]+$/.test(str)) {
            result.alphabets.push(str.toUpperCase());
            // Store individual characters for concatenation
            for (let char of str) {
                alphabetChars.push(char.toLowerCase());
            }
        }
        // Everything else is special character
        else {
            result.special_characters.push(str);
        }
    });

    // Create concatenated string in reverse order with alternating caps
    const concatString = createConcatString(alphabetChars);
    
    return {
        ...result,
        sum: result.sum.toString(),
        concat_string: concatString
    };
}

// Helper function to create concatenated string with alternating caps
function createConcatString(alphabetChars) {
    // Reverse the order
    const reversed = alphabetChars.reverse();
    
    // Apply alternating caps
    let result = '';
    for (let i = 0; i < reversed.length; i++) {
        if (i % 2 === 0) {
            result += reversed[i].toUpperCase();
        } else {
            result += reversed[i].toLowerCase();
        }
    }
    
    return result;
}

// GET endpoint for basic health check
app.get('/bfhl', (req, res) => {
    try {
        res.status(200).json({
            operation_code: 1
        });
    } catch (error) {
        res.status(500).json({
            is_success: false,
            error: "Internal server error"
        });
    }
});

// POST endpoint - main logic
app.post('/bfhl', (req, res) => {
    try {
        // Validate request body
        if (!req.body || !Array.isArray(req.body.data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input. 'data' must be an array."
            });
        }

        const { data } = req.body;
        
        // Process the input data
        const processedData = processData(data);
        
        // Create response
        const response = {
            is_success: true,
            user_id: `${USER_INFO.full_name}_${USER_INFO.birth_date}`,
            email: USER_INFO.email,
            roll_number: USER_INFO.roll_number,
            odd_numbers: processedData.odd_numbers,
            even_numbers: processedData.even_numbers,
            alphabets: processedData.alphabets,
            special_characters: processedData.special_characters,
            sum: processedData.sum,
            concat_string: processedData.concat_string
        };

        res.status(200).json(response);
        
    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            error: "Internal server error"
        });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        is_success: false,
        error: "Something went wrong!"
    });
});

// Handle 404
app.use('*', (req, res) => {
    res.status(404).json({
        is_success: false,
        error: "Endpoint not found"
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/bfhl`);
});

module.exports = app;

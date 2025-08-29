# BFHL API - VIT Full Stack Question Paper

A REST API built with Node.js and Express that processes input arrays and returns categorized data according to VIT Full Stack requirements.

## Features

- **POST /bfhl**: Main endpoint that processes input data
- **GET /bfhl**: Health check endpoint
- Input validation and error handling
- Categorizes data into numbers, alphabets, and special characters
- Calculates sum of numbers
- Creates concatenated string with alternating caps

## API Specification

### POST /bfhl

**Request Body:**
```json
{
  "data": ["a","1","334","4","R", "$"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com", 
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334","4"],
  "alphabets": ["A","R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

### GET /bfhl

**Response:**
```json
{
  "operation_code": 1
}
```

## Setup Instructions

### Local Development

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd app_bajaj
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Update personal details in server.js:**
   ```javascript
   const USER_INFO = {
       full_name: "your_name", // Your actual name in lowercase
       birth_date: "ddmmyyyy", // Your birth date
       email: "your@email.com", // Your email
       roll_number: "YOUR123" // Your roll number
   };
   ```

4. **Start the server:**
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

5. **Test the API:**
   ```bash
   npm test
   ```

The API will be available at `http://localhost:3000/bfhl`

### Deployment

#### Vercel Deployment

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

#### Other Hosting Options

- **Railway**: Connect your GitHub repository
- **Render**: Connect your GitHub repository  
- **Heroku**: Use git deployment

## Testing

The project includes comprehensive tests that validate:
- API response structure
- Data categorization logic
- Sum calculation
- String concatenation with alternating caps

Run tests with:
```bash
npm test
```

## Logic Details

### Data Processing

1. **Numbers**: Categorized as odd/even, included in sum calculation
2. **Alphabets**: Converted to uppercase, individual characters stored for concatenation
3. **Special Characters**: Everything that's not a number or alphabet

### Concatenation Logic

1. Extract all alphabetic characters from input
2. Reverse the order
3. Apply alternating caps (lowercase for even indices, uppercase for odd indices)

## Examples

### Example A
Input: `["a","1","334","4","R", "$"]`
- Odd numbers: ["1"]
- Even numbers: ["334","4"] 
- Sum: 339 (1+334+4)
- Alphabets: a,R → reversed: R,a → alternating: Ra

### Example B  
Input: `["2","a", "y", "4", "&", "-", "*", "5","92","b"]`
- Alphabets: a,y,b → reversed: b,y,a → alternating: bYa → ByA

### Example C
Input: `["A","ABcD","DOE"]`
- Alphabets: A,A,B,c,D,D,O,E → reversed: E,O,D,D,c,B,A,A → alternating: eOdDcBaA → EoDdCbAa

## Error Handling

- Invalid input validation
- Graceful error responses
- Server error handling
- 404 handling for unknown routes

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Security**: Helmet.js
- **CORS**: cors
- **Deployment**: Vercel (configured)

## Important Notes

- Numbers are returned as strings in the response
- All alphabets are converted to uppercase in the alphabets array
- The concat_string follows specific alternating caps logic
- User ID format: `{full_name}_{ddmmyyyy}`

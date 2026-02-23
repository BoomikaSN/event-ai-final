# AI Report Backend

This is the backend server for the MedExplain AI application. It uses Google's Gemini AI to analyze medical reports.

## Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Configure Environment**:
    - Open `.env` file.
    - Replace `YOUR_GENERATIVE_AI_API_KEY_HERE` with your actual Google Gemini API Key.
    - You can get a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

3.  **Run the Server**:
    ```bash
    npm start
    ```
    The server will run on `http://localhost:8000`.

## API Endpoints

### `POST /analyze`
-   **Description**: Upload a medical report (PDF, Image, Text) for AI analysis.
-   **Body**: `multipart/form-data` with a field named `file`.
-   **Response**: JSON object containing the simplified report.

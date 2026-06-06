# College Event Portal Backend

This is the backend server for the College Event Portal. It is built using Node.js, Express, and MongoDB.

## Prerequisites & Requirements

Before running the backend, make sure you have the following installed on your machine:

1. **Node.js**: You can download it from [nodejs.org](https://nodejs.org/).
2. **MongoDB**: The server requires a local MongoDB instance. You must download and install the MongoDB Community Server.
   - **Download Link:** [MongoDB Community Server](https://www.mongodb.com/try/download/)
   - After installing, ensure the MongoDB service is running on your machine (it typically runs on `127.0.0.1:27017` by default).

## Installation

1. Navigate to the `backend` directory in your terminal:
   ```bash
   cd backend
   ```
2. Install the required Node.js dependencies:
   ```bash
   npm install
   ```

## How to Run

Once everything is installed, you can start the backend server using the following command:

```bash
npm run start
```

*(Alternatively, you can use `npm run dev` to run the server with Nodemon, which will automatically restart the server whenever you save changes to the code).*

If everything is set up correctly, you should see the following output in your terminal:
```text
Server executing live in development mode on port 3000
MongoDB Connected: 127.0.0.1
```

You can verify that the API is running by visiting [http://localhost:3000/](http://localhost:3000/) in your web browser.

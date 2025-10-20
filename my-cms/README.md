# My CMS

## Overview
My CMS is a content management system designed to provide a user-friendly interface for managing content such as posts and pages. It consists of a backend built with TypeScript and a frontend built with React.

## Features
- User authentication and authorization
- Create, update, and delete posts and pages
- File upload and storage management
- Responsive design for various devices

## Project Structure
```
my-cms
├── backend
│   ├── src
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── frontend
│   ├── src
│   ├── package.json
│   └── tsconfig.json
├── scripts
│   ├── migrate.ts
│   └── seed.ts
├── tests
│   ├── backend
│   └── frontend
├── package.json
├── lerna.json
├── tsconfig.json
└── .gitignore
```

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (version 6 or higher)
- TypeScript (for backend)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd my-cms
   ```

2. Install dependencies for the backend:
   ```
   cd backend
   npm install
   ```

3. Install dependencies for the frontend:
   ```
   cd frontend
   npm install
   ```

### Configuration
- Copy the `.env.example` file in the backend directory to `.env` and fill in the required environment variables.

### Running the Application
- To start the backend server:
  ```
  cd backend
  npm start
  ```

- To start the frontend application:
  ```
  cd frontend
  npm start
  ```

## Testing
- To run backend tests:
  ```
  cd tests/backend
  npm test
  ```

- To run frontend tests:
  ```
  cd tests/frontend
  npm test
  ```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License
This project is licensed under the MIT License.
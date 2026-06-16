# GitHub Profile Analyzer API

A backend service built with Node.js, Express.js, and MySQL that analyzes GitHub user profiles using the GitHub Public API and stores useful insights in a MySQL database.

## Features

* Fetch GitHub profile data using username
* Analyze profile statistics
* Store analysis results in MySQL
* Retrieve all analyzed profiles
* Retrieve a single analyzed profile by username
* RESTful API architecture
* Environment variable support using dotenv
* Postman collection included for API testing

---

## Tech Stack

* Node.js
* Express.js
* MySQL
* GitHub Public API
* Axios
* dotenv

---

## Project Structure

```text
src
│
├── config
│   └── db.js
│
├── controllers
│   └── githubController.js
│
├── models
│   └── profileModel.js
│
├── routes
│   └── githubRoutes.js
│
├── services
│   └── githubService.js
│
└── app.js
```

---

## Installation

### Clone the Repository

```bash
git clone <repository-url>
cd github-profile-analyzer
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the root directory.

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=github_analyzer
DB_PORT=3306

PORT=3000
```

### Start the Server

```bash
node --watch src/app.js
```

---

## Database Setup

Create the database:

```sql
CREATE DATABASE github_analyzer;
```

Use the database:

```sql
USE github_analyzer;
```

Create the profiles table:

```sql
CREATE TABLE profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100),
    name VARCHAR(255),
    followers INT,
    following INT,
    public_repos INT,
    public_gists INT,
    account_created DATETIME,
    repo_follower_ratio FLOAT,
    analyzed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## API Endpoints

### Analyze and Save GitHub Profile

**POST**

```http
/api/profile/:username
```

Example:

```http
POST /api/profile/octocat
```

Response:

```json
{
  "success": true,
  "message": "Profile analyzed and saved successfully"
}
```

---

### Get All Analyzed Profiles

**GET**

```http
/api/profiles
```

Response:

```json
{
  "success": true,
  "count": 1,
  "data": []
}
```

---

### Get Profile By Username

**GET**

```http
/api/profile/:username
```

Example:

```http
GET /api/profile/octocat
```

Response:

```json
{
  "success": true,
  "data": {}
}
```

---

## Analysis Performed

The application calculates the following insight:

### Repository to Follower Ratio

```text
public_repositories / followers
```

This metric helps estimate repository activity relative to audience size.

---

## Testing

Use the included Postman collection:

```text
Github-analyzer.postman_collection.json
```

Import it into Postman and test all endpoints.

---

## Future Improvements

* Prevent duplicate profile analysis
* Fetch repository statistics
* Calculate total stars and forks
* Determine most used programming language
* Deploy on Render or Railway
* Add authentication and rate limiting

---

## Author

Deepanjan Dey

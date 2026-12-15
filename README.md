# SmartInvestor

## An AI-powered investment assistant that helps users understand and compare investment opportunities through natural language questions. It uses Retrieval-Augmented Generation (RAG), vector embeddings, and AI-generated responses to provide relevant investment information, explain risks, and clarify returns, lock-in periods, and exit conditions.

## View Live

* [View Live](https://smartinvestor1-c.vercel.app/assistant)

## Table of Contents

* [Features](#features)
* [Tech Stack](#tech-stack)
* [Project Structure](#project-structure)
* [Installation](#installation)
* [Platform Workflow](#platform-workflow)
* [API Endpoints](#api-endpoints)
* [Screenshots](#screenshots)
* [Author](#author)

## Features

* View available investment opportunities with pricing, expected returns, risk levels, available units, lock-in periods and exit.
* Ask questions in plain English about available investment opportunities.
* Compare two investment opportunities based on returns, risks, and other details.
* Automatically process investment opportunities into text chunks and embeddings for semantic search.
* Store and retrieve relevant knowledge using vector search.
* Generate context-aware AI responses using a Retrieval-Augmented Generation (RAG) pipeline.
* Limit AI assistant requests, resetting the limit the next day.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js |
| UI Styling | Tailwind CSS |
| Charts | Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| AI Features | RAG, Embedding, AI API |
| API Communication | REST APIs, Axios |
| Routing | React Router |
| Deployment | Vercel |

## Project Structure

```text
SmartInvestor/
│
├── client/
│   ├── app/
│   │   ├── assistant/
│   │   │   └── page.jsx
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.jsx
│   │   └── page.jsx
│   │
│   ├── components/
│   │   ├── assistant/
│   │   │   ├── Form.jsx
│   │   │   └── Message.jsx
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   └── opportunities/
│   │       └── OppCard.jsx
│   │
│   ├── .gitignore
│   ├── eslint.config.mjs
│   ├── jsconfig.json
│   ├── next.config.mjs
│   ├── package.json
│   ├── package-lock.json
│   └── postcss.config.mjs
|
├── screenshots/
│
├── server/
│   ├── config/
│   │   └── mongodb.js
│   │
│   ├── controllers/
│   │   ├── assistantController.js
│   │   └── oppController.js
│   │
│   ├── middleware/
│   │   └── errorMiddleware.js
│   │
│   ├── models/
│   │   ├── AiLimit.js
│   │   ├── knowledgeModel.js
│   │   └── oppModel.js
│   │
│   ├── routes/
│   │   ├── assistantRoute.js
│   │   └── oppRoute.js
│   │
│   ├── utils/
│   │   ├── embedding.js
│   │   └── processOpp.js
│   │
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   ├── seed.js
│   └── server.js
│
└── README.md
```

## Installation

### Prerequisites

Make sure Node.js 18+, Git, and MongoDB are available. A Cloudflare Account ID and API token is required for AI-powered features.

### Clone the Project

```bash
git clone https://github.com/rohitxthakare/SmartInvestor.git
cd SmartInvestor
```

### Server Setup

```bash
cd server
npm install
```

Create a `.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_uri_with_db_name_and_options
CLIENT_URL=http://localhost:3000
NODE_ENV=development
CF_ID=your_cloudflare_account_id
CF_API_KEY=your_cloudflare_api_key
```

Run the server:

```bash
npm run dev
```

### Client Setup

```bash
cd client
npm install
```

Create a `.env`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Run the client:

```bash
npm run dev
```

## Platform Workflow

```text
User
 └── SmartInvestor
      ├── View Investment Opportunities
      └── AI Assistant
           ├── Ask Questions
           ├── Compare Opportunities
           └── Get AI-Powered Insights
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/opps | Retrieve all available investment opportunities. |
| POST | /api/assistant | Generate AI-powered answers to investment questions and compare opportunities. |

## Screenshots

![assistantPage1](screenshots/assistantPage1.png)
![assistantPage2](screenshots/assistantPage2.png)
![assistantPage3](screenshots/assistantPage3.png)
![assistantPage4](screenshots/assistantPage4.png)
![assistantPage5](screenshots/assistantPage5.png)

## Author

**Rohit Thakare**
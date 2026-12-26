# CloudWise – Smart Cloud Workload Advisor

## 1. Project Overview

- **Project Name:** CloudWise – Smart Cloud Workload Advisor
- **Student Name:** Pragya Singh
- **Roll Number:** 2500320100831
- **Section:** CSE 26
- **Problem Statement:** Problem 2 – Cloud Workload Advisor
- **Project Summary:** A smart workload advisor that recommends cloud models, compares costs, and simulates elastic scaling.

CloudWise is an academic cloud workload advisor developed using a fictional ABES Cloud rate card. It helps users analyse application workloads, compare cloud service models, estimate monthly costs, and understand the benefits of auto-scaling.

## 2. Features

- Workload input with 24-hour traffic patterns.
- Smart cloud model recommendation.
- Monthly cost comparison across five service models.
- Compute, storage, and data transfer cost breakdown.
- Elasticity simulator with scaling metrics.
- Saved scenarios using a cloud database.
- Shareable scenario links.
- Side-by-side scenario comparison.
- Recommendation methodology and pricing assumptions.
- REST API for workload estimation.

## 3. System Parameters and Configuration

CloudWise uses the following fictional ABES Cloud parameters:

| Parameter | Value |
|---|---:|
| Target utilisation | 70% |
| Minimum instances | 1 |
| Scale-up delay | 1 hour |
| Billing month | 30 days / 720 hours |
| Storage cost | ₹2 per GB/month |
| Data transfer cost | ₹5 per GB |

### Compute pricing

| Service | Price | Capacity |
|---|---:|---:|
| Small VM | ₹4/hour | 100 requests/sec |
| Medium VM | ₹8/hour | 200 requests/sec |
| Large VM | ₹16/hour | 400 requests/sec |
| Reserved IaaS | 40% discount | Reserved capacity |
| PaaS instance | ₹6/hour | 150 requests/sec |
| SaaS | ₹150/user/month | Unlimited |
| On-premise | ₹2,40,000 initial cost | Large VM |

On-premise maintenance: ₹3,000/month. Initial server cost is amortised over 36 months.

### Calculation assumptions

- Monthly compute cost is calculated using hourly instance requirements.
- Storage and data transfer costs are calculated separately.
- Reserved IaaS is charged for all 720 hours.
- SaaS cost depends on the number of users.
- On-premise cost includes amortised server cost and monthly maintenance.

## 4. Technical Architecture

### Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| Backend | Next.js API Routes |
| Database | Neon PostgreSQL |
| Deployment | Vercel |
| Version Control | GitHub |

### Architecture Flow

User → Next.js Frontend → API Routes → Recommendation Engine and Cost Calculator → Neon PostgreSQL → Results displayed on Dashboard.

The frontend collects workload information. Backend API routes process the workload, calculate estimated costs, and generate recommendations. Saved scenarios are stored in Neon PostgreSQL.

**Architecture Diagram:** [View CloudWise Architecture Diagram](CloudWise_Architecture_Diagram.png)

## 5. REST API Documentation

### POST /api/estimate

Calculates provider costs and recommends a suitable cloud provider.

**Endpoint:**
`https://cloudwise-project-puce.vercel.app/api/estimate`

**Method:** POST

**Request Body:**

```json
{
  "workload": {
    "applicationName": "College ERP",
    "expectedUsers": 500,
    "storageGb": 117,
    "monthlyDataTransferOutGb": 88,
    "requiresOsLevelControl": true,
    "mustKeepDataOnCampus": false,
    "trafficTemplate": "college-erp",
    "hourlyTrafficRps": [
      5, 4, 3, 3, 4, 8, 18, 45,
      110, 180, 165, 140, 95, 120,
      155, 130, 85, 55, 65, 75,
      50, 30, 18, 10
    ]
  }
}
```

**Response:** Returns:
- `ok`
- `estimates`
- `recommendedProvider`
- `recommendationReasons`
- `calculatedAt`

### Other API Routes

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/scenarios` | Fetch saved scenarios |
| POST | `/api/scenarios` | Save a scenario |
| DELETE | `/api/scenarios` | Delete a scenario |
| GET | `/api/scenarios/[id]` | Fetch a scenario by ID |
| GET | `/health` | Health check |

## 6. Cloud Deployment and Zero-Cost Usage

- **Frontend and backend hosting:** Vercel Hobby.
- **Database:** Neon PostgreSQL Free Plan.
- **Source code:** Public GitHub repository.
- **Environment variable:** `DATABASE_URL`.

The project uses free-tier services and does not require paid cloud infrastructure for its current deployment. Usage remains subject to the providers' free-tier limits.

The database connection string is stored securely as an environment variable and is not committed to GitHub.

### Deployment Proof

- **Vercel Free Plan:** [View Screenshot](vercel-free-plan.png.jpeg)
- **Neon Free Plan:** [View Screenshot](Neon-free-plan.png.jpeg)
- **Live Backend Health Check:** [Check API](https://cloudwise-project-puce.vercel.app/health)

## 7. Scaling to 800 Users

CloudWise can be extended to support approximately 800 concurrent users through:

1. Deploying the application on scalable hosting infrastructure.
2. Using stateless API routes so requests can be handled independently.
3. Using database connection pooling.
4. Optimising database queries and indexing frequently accessed fields.
5. Caching suitable read-only results.
6. Monitoring application performance and database usage.
7. Applying rate limits and request validation.

**Note:** 800 concurrent users is a proposed scalability target, not a verified load-test result.

## 8. Local Setup Instructions

### Prerequisites
- Node.js
- npm
- Git

### Installation

```bash
git clone https://github.com/pragya164/CloudWise_Project.git
cd CloudWise_Project
npm install
```

Create a `.env.local` file in the project root:

```env
DATABASE_URL=your_neon_database_connection_string
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

### Production Build

```bash
npm run build
```

## 9. Project Links

- **Live Application:** https://cloudwise-project-puce.vercel.app/
- **Health Check:** https://cloudwise-project-puce.vercel.app/health
- **GitHub Repository:** https://github.com/pragya164/CloudWise_Project
- **Demo Video:** [Watch CloudWise Demo](https://drive.google.com/file/d/1ZqdhP_gwp-JKfy7ifrUq7P4OszsBIDfY/view?usp=sharing)
- **Architecture Diagram:** [View CloudWise Architecture Diagram](CloudWise_Architecture_Diagram.png)

## 10. Limitations

- Uses fictional ABES Cloud pricing for academic simulation.
- Estimates are not actual commercial cloud bills.
- Taxes and additional operational costs are excluded.
- The 800-user scalability target has not been load tested.
- SLA breach hours represent simulated scaling delays, not measured downtime.

## 11. AI Tool Declaration

AI tools, including ChatGPT and Google Antigravity, were used for assistance with understanding concepts, debugging, and improving documentation. The project implementation, testing, and final review were carried out by the student.

## 12. Student Declaration

I declare that this project has been developed and reviewed by me as part of the Cloud Hackathon 2026. I understand the implementation and the concepts used in this project.

💰 FinTrack – Finance Dashboard UI
📌 Overview

FinTrack is a frontend-only Finance Dashboard built with React.js, Tailwind CSS, and Vite.
It enables users to:

Track financial activity
Explore transactions
Understand basic spending patterns

Focus: Clean UI, component structure, and frontend state management using mock data.

🚀 Features
1. Dashboard Overview
Summary cards:
Total Balance
Income
Expenses
Visualizations:
Time-based chart – balance trend
Category-based chart – spending breakdown

2. Transactions Section
Displays:
Date
Amount
Category
Type: Income / Expense
Functionalities:
Search transactions
Filter by category or type
Sort by date or amount

3. Role-Based UI (Frontend Simulation)
Viewer: View data only
Admin: Add, edit, delete transactions
Role switching via a dropdown toggle

4. Insights Section
Highest spending category
Monthly income vs expense comparison
Observations derived from transaction data

5. State Management
Centralized using Zustand
Manages:
Transactions data
Filters and search
Selected user role
Ensures consistent UI updates

6. UI & UX
Clean, readable, and responsive design
Works on different screen sizes
Handles empty or no-data states gracefully
Data persists across refresh


⚙️ Local Setup
# 1. Clone repository
git clone https://github.com/Alishabikhani11/financial-dashboard-FinTrack.git

# 2. Navigate to the project folder
cd financial-dashboard-FinTrack/FinTrack

# 3. Install dependencies
npm install

# 4. Start development server
npm run dev

# 5. Open in browser
http://localhost:5173


🌐 Deployment (Vercel)
Go to Vercel and log in via GitHub
Click New Project → Import Git Repository
Select repo: financial-dashboard-FinTrack
Set Root Directory: FinTrack
Framework: Vite
Build Command: npm run build
Output Directory: dist
Click Deploy

Live Demo URL: https://fintrack-one-azure.vercel.app/

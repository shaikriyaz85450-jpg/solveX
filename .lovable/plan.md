

# DSA Problem Tracker — Implementation Plan

## Overview
A frontend-only problem tracking app for coding interview prep. Uses mock data and local state, structured for easy Firebase integration later.

## Pages & Features

### 1. Login Page (UI only)
- Email & password fields with a clean card layout
- "Remember me" checkbox and "Forgot password?" link
- Social login buttons (Google, GitHub) — visual only
- Link to sign up

### 2. Reset Password Page (UI only)
- Email input with "Send Reset Link" button
- Success confirmation message state

### 3. Dashboard
- Summary stats: total problems, solved count, to-do count, favorites count
- Progress bar or pie chart showing solve rate
- Recent activity list (last added/solved problems)
- Quick-add problem button
- Difficulty breakdown (Easy / Medium / Hard)

### 4. Problems List
- Problem cards showing: title, difficulty badge (Easy/Medium/Hard), status (To-Do / Solved), topic tags, and a favorites heart icon
- Search bar with real-time filtering by title
- Filters: by difficulty, status, topic, and favorites
- Sort by: date added, difficulty, title
- Toggle between card view and table view
- Click a card to expand and see notes & details

### 5. Add Problem Page
- Form fields: title, difficulty (select), topics/tags (multi-select), link to problem, status, notes (rich text area), time/space complexity
- Pre-populated topic options (Arrays, Strings, Trees, Graphs, DP, etc.)
- Form validation with clear error messages

### 6. Collections Page
- Predefined collections by topic (Arrays, Trees, DP, etc.) plus user-created custom lists
- Collection cards showing problem count and completion percentage
- Click into a collection to see its problems
- Create/rename/delete custom collections
- Add problems to collections from the problem detail view

## Design & Layout
- Clean, modern design with a sidebar navigation
- Light mode with option for dark mode toggle
- Responsive: sidebar collapses to bottom nav on mobile
- Consistent card-based UI throughout
- Color-coded difficulty badges (green/yellow/red)

## Data & Architecture
- All data stored in React state with mock/seed data
- Service layer with clear interfaces ready for Firebase swap
- Component-based structure with shared UI components
- React Router for page navigation


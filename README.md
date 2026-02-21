# Admin Panel (CMS) for Website

🇬🇧 English | [🇷🇺 Русский](README.ru.md)

Administrative panel for managing website content: requests, reviews, articles, services, categories, and data filtering.

The project is an internal CMS system for moderation and website data management.

---

## 🚀 Running the Project

### 1. Install dependencies

```bash
npm install
```

### 2. Start the project

```bash
npm run start
```

After запуск, the project will be available at:

- http://localhost:3000

---

## 📌 Features

### 🗂 Requests
- View incoming requests
- Toggle modes: **simple requests / with brief**
- Sort by date
- Change request status
- View detailed information
- Pagination

### 📝 Reviews (Moderation)
- View user reviews
- Rating display
- Status management:
  - Pending moderation
  - Published on website
  - Archived
- Delete reviews
- Pagination

### 📚 Articles
- Search by title
- Filter by category
- Create articles
- Edit articles
- Delete articles
- Manage visibility on the **homepage**
- Pagination

### 🏷 Journal Categories
- Add / edit / delete categories

### 🛠 Services
- Add / edit / delete services
- Assign to category
- Assign to technology

### 🔍 Filters
- Data filtering by parameters
- Interface state persistence (if implemented)

---

## 🎨 UI / UX Features
- Sidebar navigation
- Tabular data representation
- Dropdown elements and statuses
- Pagination
- UI states (hover / active / disabled)

---

## 🛠 Technologies
- JavaScript
- React
- HTML
- CSS
- npm

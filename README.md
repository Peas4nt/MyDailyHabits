# Daily Habits – Laravel Test Project

A simple habit tracking web application built with **Laravel** and **Blade**.  
This project is inspired by the idea of https://www.dailyhabits.xyz/ and replicates its core logic in a simplified form.

This is my **first Laravel project**, created as a test project to practice Laravel architecture, PostgreSQL, migrations, and clean code structure using Actions, Controllers, and Models.

---

## Versions
- Blade version: https://github.com/Peas4nt/MyDailyHabits
- React version: https://github.com/Peas4nt/MyDailyHabits/tree/react-version

---

## 🚀 Project Overview

The application allows users to:

- Register and log in
- Create personal habits
- Track habits for a selected month
- Leave comments for specific days
- Store all data in a PostgreSQL database

Core logic:

1. User registers and logs in
2. User creates one or more habits
3. User tracks daily progress within a month
4. User can leave comments for specific dates
5. All data is stored and managed in PostgreSQL

---

## 🛠️ Tech Stack

- **Backend:** Laravel
- **Frontend:** Blade (Laravel templating engine)
- **Database:** PostgreSQL
- **Architecture:** MVC (Models, Controllers, Actions)
- **Migrations:** Laravel migration system

---

## 🏗️ Architecture

The project follows Laravel’s MVC structure with additional separation of business logic into **Actions**.

### Models

Models represent database tables and relationships.

Example models:
- User
- Habit
- Comment
- HabitProgress

Relationships:

- A User has many Habits
- A Habit belongs to a User
- A Habit has many Comments
- Comments are linked to a specific date

---

### Controllers

Controllers:

- Handle HTTP requests
- Validate input data
- Call Action classes

Controllers stay clean by delegating business logic to Actions.

---

## 🗄️ Database

The project uses **PostgreSQL**.

All tables are created using Laravel **migrations**.

Main tables:

- users
- habits
- comments

Foreign keys and cascade deletes are configured where necessary.

## ⚙️ Installation & Setup

```bash
# Run database migrations
php artisan migrate

# Install frontend dependencies
npm install

# Build assets
npm run build
```

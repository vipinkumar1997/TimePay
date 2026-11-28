# Overtime & Attendance Management System

A modern web application built with Python Flask, SQLite, and Bootstrap 5.

## Features

- **User Authentication**: Secure registration and login.
- **Dashboard**: Visual statistics, charts, and quick actions.
- **Overtime Management**: Add and track overtime hours.
- **Attendance Tracking**: Mark daily attendance with status and time.
- **Profile Management**: Update salary and overtime rates.
- **Export**: Export data to Excel and PDF.

## Installation

1.  **Install Python**: Ensure Python 3.11+ is installed on your system.
2.  **Create a Virtual Environment** (Optional but recommended):
    ```bash
    python -m venv venv
    # Windows
    venv\Scripts\activate
    # Mac/Linux
    source venv/bin/activate
    ```
3.  **Install Dependencies**:
    ```bash
    pip install -r requirements.txt
    ```

## Running the Application

1.  Run the application:
    ```bash
    python run.py
    ```
2.  Open your browser and go to: `http://127.0.0.1:5000`

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `SECRET_KEY` | Yes (production) | Flask secret key. The app refuses to start in production without it. |
| `DATABASE_URL` | No | Defaults to local SQLite. On Render, set to your Postgres internal URL. |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | No | Used by `create_admin.py`. If `ADMIN_PASSWORD` is unset, a random password is generated and printed once. |
| `ENABLE_KEEP_ALIVE` | No | Set to `1` only for local testing; leave off on Render. |
| `FLASK_DEBUG` | No | Set to `1` for local development only. Never enable in production. |

## Deploying on Render.com

1.  Push this repository to GitHub and create a new **Web Service** on Render.
2.  Render picks up `render.yaml` automatically (Blueprint deploy), or configure manually:
    - **Runtime**: Python 3.11
    - **Build Command**: `pip install -r requirements.txt`
    - **Start Command**: `gunicorn run:app --bind 0.0.0.0:$PORT --workers 2 --threads 4 --timeout 90`
    - **Health Check Path**: `/health`
3.  Set the `SECRET_KEY` environment variable (Render can auto-generate it via `render.yaml`).
4.  For persistent data, create a Render **Postgres** instance and set `DATABASE_URL` to its *Internal Database URL*. Without it, the app uses SQLite, which resets on every deploy on Render's ephemeral disk.
5.  To create the super admin, open the Render **Shell** and run `python create_admin.py` once.

## Usage

1.  **Register** a new account.
2.  Go to **Profile** to set your Monthly Salary and Overtime Rate.
3.  Use **Add OT** to log overtime hours.
4.  Use **Attendance** to mark your daily status.
5.  View your **Dashboard** for insights and charts.
6.  **Export** your data using the buttons on the dashboard.

## Tech Stack

-   **Backend**: Python, Flask, SQLAlchemy, SQLite/Postgres
-   **Frontend**: HTML5, Bootstrap 5, Chart.js
-   **Export**: Pandas, OpenPyXL, FPDF

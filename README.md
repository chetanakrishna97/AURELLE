# AURELLE – Full-Stack E-Commerce Platform

AURELLE is a premium women's fashion e-commerce web application built using React.js, TypeScript, Python Django, Django REST Framework and PostgreSQL.

The application provides a responsive shopping experience with product browsing, customer authentication, product variants, shopping cart, wishlist, address management, checkout and order tracking.

## Features

### Customer Features
- Customer registration and login using JWT authentication
- Browse products and view product details
- Product variants with size and color selection
- Add and remove products from wishlist
- Add, update and remove cart items
- Save and manage delivery addresses
- Checkout with Cash on Delivery (COD)
- Place orders and view order history
- Order confirmation with order details
- Customer profile and password management
- Submit customer feedback

### Backend Features
- Python Django backend
- Django REST Framework APIs
- PostgreSQL database integration
- JWT-based authentication
- Product, category and collection APIs
- Cart and wishlist management
- Order processing and inventory updates
- Customer address and feedback management

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, TypeScript |
| Styling | HTML5, CSS3, Tailwind CSS |
| UI Libraries | Lucide React, Framer Motion |
| Routing | React Router DOM |
| Build Tool | Vite |
| Backend | Python, Django |
| API | Django REST Framework |
| Authentication | JSON Web Tokens (JWT) |
| Database | PostgreSQL |
| Version Control | Git, GitHub |

## Project Structure

```text
AURELLE/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── data/
│   ├── public/
│   └── package.json
│
├── backend-python/
│   ├── aurelle/
│   ├── accounts/
│   ├── products/
│   ├── cart/
│   ├── orders/
│   ├── customers/
│   ├── wishlist/
│   ├── requirements.txt
│   ├── .env.example
│   └── manage.py
│
├── database/
│   ├── schema.sql
│   └── seed.sql
│
├── .gitignore
└── README.md
```

## Prerequisites

- Python 3.12 or later
- Node.js and npm
- PostgreSQL
- Git

## Local Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd AURELLE
```

### 2. Create the PostgreSQL Database

Using pgAdmin or PostgreSQL, create a database named:

```text
aurelle_db
```

Configure the database connection details in the backend environment file.

### 3. Set Up the Django Backend

```powershell
cd backend-python
python -m venv .venv
.venv\Scripts\activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

#### Configure Environment Variables

Create your local `.env` file:

```powershell
Copy-Item .env.example .env
```

Generate a new Django secret key:

```bash
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

Open `.env` and configure:

```env
DJANGO_SECRET_KEY=your_generated_secret_key
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1

DB_NAME=aurelle_db
DB_USER=postgres
DB_PASSWORD=your_postgresql_password
DB_HOST=localhost
DB_PORT=5433
```

Replace the example values with your local credentials.

**Security:** Never upload `.env`, database passwords or Django secret keys to GitHub.

#### Run Database Migrations

```bash
python manage.py migrate
```

Create an administrator account:

```bash
python manage.py createsuperuser
```

Start the Django backend:

```bash
python manage.py runserver
```

Backend URL:

`http://127.0.0.1:8000/`

### 4. Set Up the React Frontend

Open a separate terminal from the project root:

```powershell
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173/`

## Database Information

The application uses PostgreSQL as its relational database.

Django migrations manage the database structure.

The SQL files in the `database/` folder are provided as reference and seed scripts. Django migrations are the source of truth when setting up the application.

## Application Modules

- Accounts and Authentication
- Product Catalog
- Product Variants
- Shopping Cart
- Wishlist
- Customer Addresses
- Checkout
- Order Management
- Order History
- Customer Profile
- Feedback Management

## Payment Information

The current checkout implementation supports Cash on Delivery (COD).

Online payment gateway integration is not included.

## Future Enhancements

- Online payment gateway integration
- Advanced product search and filtering
- Product rating aggregation
- Email notifications
- Production deployment
- Advanced inventory management

## Author

Developed as a full-stack e-commerce portfolio project.

## License

This project is intended for educational and portfolio purposes.
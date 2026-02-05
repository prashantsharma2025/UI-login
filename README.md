# Django Login Application

A Django REST Framework application with a user login system. Users can be created via command line and login through a web UI.

## Features

- ✅ User authentication using Django's built-in User model
- ✅ REST API endpoints for login/logout
- ✅ Token-based authentication
- ✅ Session authentication
- ✅ Modern, responsive login UI
- ✅ User profile display after login

## Project Structure

```
project/
├── authentication/          # Authentication app
│   ├── __init__.py
│   ├── admin.py
│   ├── apps.py
│   ├── models.py
│   ├── serializers.py      # DRF serializers
│   ├── tests.py
│   ├── urls.py             # App URLs
│   └── views.py            # API views
├── login_project/          # Main project
│   ├── __init__.py
│   ├── asgi.py
│   ├── settings.py         # Project settings
│   ├── urls.py             # Main URL config
│   └── wsgi.py
├── static/                 # Static files
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── login.js
├── templates/              # HTML templates
│   └── login.html
├── manage.py
└── requirements.txt
```

## Setup Instructions

### 1. Create a Virtual Environment

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

### 2. Install Dependencies

```powershell
pip install -r requirements.txt
```

### 3. Run Migrations

```powershell
python manage.py makemigrations
python manage.py migrate
```

### 4. Create a Superuser (Command Line User Creation)

```powershell
python manage.py createsuperuser
```

Follow the prompts to create a user:
- Username: (enter your username)
- Email address: (optional)
- Password: (enter your password)
- Password (again): (confirm password)

### 5. Create Additional Users (Optional)

You can create users via Django shell:

```powershell
python manage.py shell
```

Then in the shell:

```python
from django.contrib.auth.models import User

# Create a new user
user = User.objects.create_user(
    username='testuser',
    email='test@example.com',
    password='testpassword123',
    first_name='Test',
    last_name='User'
)

print(f"User {user.username} created successfully!")
```

Exit the shell with `exit()`

### 6. Run the Development Server

```powershell
python manage.py runserver
```

### 7. Access the Application

Open your browser and navigate to:
- **Login UI**: http://127.0.0.1:8000/
- **Admin Panel**: http://127.0.0.1:8000/admin/

## API Endpoints

### Login
- **URL**: `/api/auth/login/`
- **Method**: `POST`
- **Body**:
  ```json
  {
    "username": "your_username",
    "password": "your_password"
  }
  ```
- **Response**:
  ```json
  {
    "user": {
      "id": 1,
      "username": "testuser",
      "email": "test@example.com",
      "first_name": "Test",
      "last_name": "User"
    },
    "token": "auth_token_here",
    "message": "Login successful"
  }
  ```

### Logout
- **URL**: `/api/auth/logout/`
- **Method**: `POST`
- **Headers**: `Authorization: Token <your_token>`
- **Response**:
  ```json
  {
    "message": "Logout successful"
  }
  ```

### Get Current User
- **URL**: `/api/auth/user/`
- **Method**: `GET`
- **Headers**: `Authorization: Token <your_token>`
- **Response**:
  ```json
  {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com",
    "first_name": "Test",
    "last_name": "User"
  }
  ```

## Usage

1. **Create users** using the command line (as shown in setup step 4 or 5)
2. **Open the browser** and go to http://127.0.0.1:8000/
3. **Login** with the credentials you created
4. **View your profile** after successful login
5. **Logout** using the logout button

## Technology Stack

- **Backend**: Django 4.2.7
- **API**: Django REST Framework 3.14.0
- **Authentication**: Token Authentication + Session Authentication
- **Database**: SQLite (default)
- **Frontend**: HTML, CSS, JavaScript (Vanilla)

## Security Notes

- Change the `SECRET_KEY` in `settings.py` for production
- Set `DEBUG = False` in production
- Configure proper `ALLOWED_HOSTS` for production
- Use HTTPS in production
- Consider using environment variables for sensitive settings

## Troubleshooting

### CSRF Token Issues
The application uses Django's CSRF protection. The token is automatically handled by the JavaScript code.

### CORS Issues
CORS is configured for localhost. Update `CORS_ALLOWED_ORIGINS` in settings.py for production.

### Database Issues
If you encounter database issues, try:
```powershell
python manage.py flush
python manage.py migrate
python manage.py createsuperuser
```

## License

This project is for educational purposes.

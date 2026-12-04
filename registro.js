// sirve registrar nuevos alumnos, verifica que su número de control no esté registrado antes, guarda sus datos en el almacenamiento local y los devuelve a la página de inicio para que puedan iniciar sesion.

<!-- Here the registration and login form is displayed, allowing the student to enter their information to access the bookstore and create a new account. -->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - My Page</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
          rel="stylesheet">
    <link rel="stylesheet" href="estilo.css">
</head>
<body>
    <div class="login-card">
        <h2>Welcome</h2>
        <p class="text-center text-muted">
             Log in to continue
        </p>

        <form id="loginForm">
            <!-- Student ID Number -->
            <div class="mb-3">
                <label for="control" class="form-label">
                    Student ID Number
                </label>
                <input type="text"
                       class="form-control"
                       id="control"
                       name="control"
                       placeholder="Enter your student ID number"
                       required>
            </div>
            <div class="mb-3">
                <label for="password" class="form-label">
                    Password
                </label>
                <input type="password"
                       class="form-control"
                       id="password"
                       name="password"
                       placeholder="Enter your password"
                       required>
            </div>

            <div class="text-end mb-3">
                <a href="forgot-password.html">
                    Forgot your password?
                </a>
            </div>

            <button type="submit"
                    class="btn btn-primary btn-login">
                Log In
            </button>
        </form>

        <div class="registro mt-4">
            <p>Don't have an account?</p>
            <a href="registro.html"
               class="btn btn-outline-success btn-login">
                Sign Up
            </a>
        </div>
    </div>

    <!-- Login JavaScript -->
    <script src="login.js"></script>
</body>
</html>

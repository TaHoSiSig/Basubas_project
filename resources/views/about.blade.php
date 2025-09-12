<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>About Us</title>
    <!-- Bootstrap CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
    <!-- Font Awesome for icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    
    <style>
        :root {
            --primary-green: #27ae60;
            --light-green: #e8f5e8;
            --dark-green: #1e8449;
            --text-dark: #2c3e50;
            --text-light: #7f8c8d;
            --white: #ffffff;
        }

        body {
            font-family: 'Inter', sans-serif;
            background-color: #f8fffe;
            color: var(--text-dark);
            line-height: 1.6;
        }

        /* Navbar */
        .navbar {
            background-color: var(--white) !important;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
            padding: 1rem 0;
        }

        .navbar-brand {
            font-weight: 600;
            color: var(--primary-green) !important;
            font-size: 1.5rem;
        }

        .navbar-nav .nav-link {
            color: var(--text-dark) !important;
            font-weight: 500;
            margin: 0 0.5rem;
            padding: 0.5rem 1rem !important;
            border-radius: 8px;
            transition: all 0.3s ease;
        }

        .navbar-nav .nav-link:hover,
        .navbar-nav .nav-link.active {
            color: var(--primary-green) !important;
            background-color: var(--light-green);
        }

        /* About Section */
        .about-section {
            padding: 4rem 0;
            background: linear-gradient(135deg, var(--light-green) 0%, #f8fffe 100%);
            min-height: calc(100vh - 200px);
        }

        .about-card {
            background: var(--white);
            border: none;
            border-radius: 16px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            padding: 3rem 2rem;
        }

        .about-title {
            font-size: 2.5rem;
            font-weight: 600;
            color: var(--text-dark);
            margin-bottom: 1rem;
        }

        .about-subtitle {
            color: var(--text-light);
            font-size: 1.3rem;
            margin-bottom: 2rem;
            font-weight: 400;
        }

        .about-content {
            font-size: 1.1rem;
            line-height: 1.7;
            margin-bottom: 1.5rem;
        }

        .about-content strong {
            color: var(--primary-green);
            font-weight: 600;
        }

        /* Back Button */
        .btn-back {
            background-color: transparent;
            border: 2px solid var(--primary-green);
            color: var(--primary-green);
            padding: 10px 30px;
            border-radius: 8px;
            font-weight: 500;
            transition: all 0.3s ease;
            text-decoration: none;
            display: inline-block;
            margin-top: 1rem;
        }

        .btn-back:hover {
            background-color: var(--primary-green);
            color: var(--white);
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(39, 174, 96, 0.3);
            text-decoration: none;
        }

        /* Footer */
        .footer {
            background-color: var(--text-dark);
            color: var(--white);
            padding: 2rem 0;
        }

        /* Simple decorative element */
        .leaf-icon {
            color: var(--primary-green);
            opacity: 0.7;
            font-size: 1.2rem;
            margin: 0 0.5rem;
        }

        /* Features list */
        .features-list {
            background: var(--light-green);
            border-radius: 12px;
            padding: 1.5rem;
            margin: 2rem 0;
        }

        .features-list h5 {
            color: var(--dark-green);
            font-weight: 600;
            margin-bottom: 1rem;
        }

        .features-list ul {
            list-style: none;
            padding: 0;
            margin: 0;
        }

        .features-list li {
            padding: 0.5rem 0;
            position: relative;
            padding-left: 2rem;
        }

        .features-list li::before {
            content: '\f058';
            font-family: 'Font Awesome 6 Free';
            font-weight: 900;
            color: var(--primary-green);
            position: absolute;
            left: 0;
            top: 0.5rem;
        }

        /* Responsive */
        @media (max-width: 768px) {
            .about-title {
                font-size: 2rem;
            }
            
            .about-subtitle {
                font-size: 1.1rem;
            }
            
            .about-card {
                padding: 2rem 1.5rem;
                margin: 1rem;
            }
            
            .about-section {
                padding: 2rem 0;
            }
        }
    </style>
</head>
<body>
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg">
        <div class="container">
            <a class="navbar-brand" href="{{ route('home') }}">
                <i class="fas fa-leaf"></i> My TEST Site
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item">
                        <a class="nav-link" href="{{ route('home') }}">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link active" href="{{ route('about') }}">About Us</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="{{ route('contact') }}">Contact Us</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>

    <!-- About Section -->
    <section class="about-section">
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-lg-8">
                    <div class="about-card text-center">
                        <h1 class="about-title">
                            About TEST Site
                            <span class="leaf-icon"><i class="fas fa-leaf"></i></span>
                        </h1>
                        
                        <p class="about-subtitle">
                          Ms.Mayjoy Cillo.
                        </p>
                        
                        <div class="text-start">
                            <p class="about-content">
                                This page is a TESTING WEBSITE for Maam Joy's Class Home IT 374-EL3 - Integrative Programming and Technologies 2. This TEST is currently has three pages: Home, About Us, and Contact Us. 
                            </p>
                            
                            <p class="about-content">
                                Our project currently has three pages: <strong>Home</strong>, <strong>About Us</strong>, and <strong>Contact Us</strong>. The Contact form saves submissions into the database for easy management.
                            </p>

                            <div class="features-list">
                                <h5><i class="fas fa-cogs"></i> Project Features</h5>
                                <ul>
                                    <li>Hi Maam Joy :></li>
                                 
                                </ul>
                            </div>
                        </div>

                        <a href="{{ route('home') }}" class="btn-back">
                            <i class="fas fa-arrow-left"></i> Back to Home
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer text-center">
        <div class="container">
            <p class="mb-0">
                &copy; {{ date('Y') }} My TEST Site 
            </p>
        </div>
    </footer>

    <!-- Bootstrap JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
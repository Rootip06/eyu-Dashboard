
# Eyuel Developer Portfolio

A responsive personal portfolio and dashboard featuring a developer profile, certificates, services, skills, education, contact information, and social links.

![Portfolio preview](image1.png)

## Features

- Responsive desktop and mobile navigation
- Animated typing text and reveal effects
- Developer profile and portrait
- Portfolio sections for services, skills, education, and contact
- Certificate gallery
- Telegram, GitHub, Instagram, and Hack The Box links
- Node.js server for local development and deployment
- Docker and Docker Compose support

## Technology

- HTML5
- CSS3
- JavaScript
- Node.js
- Express
- Docker
- Font Awesome

## Getting Started

### Run locally

Requirements:

- Node.js 18 or newer
- npm

From the project directory, install dependencies and start the server:

```powershell
npm install
npm start
```

Open <http://localhost:3000>.

For automatic server restarts while developing:

```powershell
npm run dev
```

You can also open `index.html` directly in a browser, although serving the project through Node.js is recommended.

### Run with Docker Compose

```powershell
docker compose up --build
```

Open <http://localhost:3000>. Stop the application with:

```powershell
docker compose down
```

To run the Docker image without Compose:

```powershell
docker build -t eyuel-portfolio .
docker run --rm -p 3000:3000 eyuel-portfolio
```

## Project Structure

```text
.
|-- index.html                 # Main portfolio page
|-- style.css                  # Shared and main-page styles
|-- script.js                  # Navigation and animation behavior
|-- server.js                  # Express static file server
|-- package.json               # npm scripts and dependencies
|-- Dockerfile                 # Docker image configuration
|-- docker-compose.yml         # Docker Compose configuration
|-- assets/                    # Portfolio subpages and assets
|-- image/                     # Portraits, certificates, and images
|-- gif/                       # GIF page resources
|-- contsain game/             # Additional project files
`-- README.md                  # Project documentation
```

## Customization

- Update page content in `index.html` and the files under `assets/`.
- Replace the portrait in `image/youuuu.jpg`.
- Replace certificates in `image/certificate1.png` and `image/certificate2.png`.
- Change colors and layout in `style.css`.
- Update typing roles and mobile navigation behavior in `script.js`.
- Change the server port with the `PORT` environment variable:

```powershell
$env:PORT=8080
npm start
```

## License

No explicit license has been added. All rights remain with the project author unless a license is added.


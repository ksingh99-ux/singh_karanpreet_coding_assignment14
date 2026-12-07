# My Portfolio Website - Coding Assignment 14

Hi! I'm Karanpreet Singh, a Full Stack Web Development student at RRC Polytech.

This is my portfolio website. It shows the projects I've built in my program so far. I built it with React, using the components from my UI Garden component library (Assignments 12 and 13). The site runs inside a Docker container at **http://localhost:5575**.

## What you need

- **Git**: https://git-scm.com/downloads
- **Docker Desktop**: https://www.docker.com/products/docker-desktop

Open Docker Desktop and wait until it says **"Engine running"** before you start.

## How to run the site

**1. Download the project**

```bash
git clone https://github.com/ksingh99-ux/singh_karanpreet_coding_assignment14.git
cd singh_karanpreet_coding_assignment14
```

**2. Build the Docker image**

```bash
docker build -t singh_karanpreet_coding_assignment14 .
```

This takes a few minutes the first time. It installs everything, makes a production build of the React app, and puts it in an Nginx web server.

**3. Start the container**

```bash
docker run -d -p 5575:5575 --name singh_karanpreet_coding_assignment14 singh_karanpreet_coding_assignment14
```

**4. Open the site**

Go to **http://localhost:5575** (or http://127.0.0.1:5575) in your browser.

That's it!

## If something goes wrong

- **"Container name is already in use"**: remove the old one, then run step 3 again:
  ```bash
  docker rm -f singh_karanpreet_coding_assignment14
  ```
- **Check if it's running:** `docker ps`
- **Stop it:** `docker stop singh_karanpreet_coding_assignment14`

## Container details

- Container name: `singh_karanpreet_coding_assignment14`
- Site files are in the working folder: `/singh_karanpreet_final_site`
- Port: `5575`

Note: the rubric mentions port 8083, but the assignment instructions say 5575, so I used 5575.

## What's on the site

- **Home**: basic information about me
- **Work**: my projects, each with a title, description, image, link and tech list. You can filter them by technology.
- **Skills**: a description, the languages and frameworks I use, and my tools
- **Resources**: websites that helped me learn, with a picture, summary and link
- **Developer Setup**: my VS Code setup, terminal setup and favourite editor font

## Running it without Docker (for development)

You need Node.js (https://nodejs.org) for this.

```bash
npm install
npm start
```

The site opens at http://localhost:3000.

To see my components in Storybook:

```bash
npm run storybook
```

Storybook opens at http://localhost:6006.

## Tools I used

- **Create React App + TypeScript**: to build the site
- **My component library**: Button, Card, Table, Dropdown, RadioButton, HeroImage, Img, Label, Text and more, from Assignments 12 and 13. I added a link and tech list to the Card, and made a new NavBar.
- **Storybook**: to show and test each component on its own
- **ESLint and Prettier**: to keep the code clean and formatted
- **Husky**: runs lint, format check and tests before every commit, so broken code can't be committed
- **GitHub Actions**: on every push it checks formatting, lint, runs the tests, builds the app and Storybook, and builds and tests the Docker container. You can see the results in the **Actions** tab on GitHub.
- **Docker + Nginx**: to package the production build and serve it on port 5575

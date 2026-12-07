export interface Project {
  title: string;
  description: string;
  image: string;
  link: string;
  tags: string[];
}

export interface Skill {
  name: string;
  category: 'Language' | 'Framework / Library';
  usedIn: string;
}

export interface Resource {
  title: string;
  image: string;
  summary: string;
  link: string;
}

export interface SetupItem {
  name: string;
  purpose: string;
}

export const profile = {
  name: 'Karanpreet Singh',
  role: 'Full Stack Web Development Student',
  school: 'RRC Polytech, Winnipeg',
  github: 'https://github.com/ksingh99-ux',
  about: [
    'I am a student in the Full Stack Web Development program at RRC Polytech in Winnipeg, Manitoba. I enjoy building web applications from the database all the way to the user interface, and I learn best by building real projects.',
    'This portfolio highlights the course work I have completed so far, including a reusable React component library, Ruby on Rails applications and Python APIs. My goal is to start my career as an entry-level Full Stack Developer.',
  ],
  facts: [
    ['Program', 'Full Stack Web Development'],
    ['School', 'RRC Polytech, Winnipeg, Manitoba'],
    ['Program dates', 'January 2026 - April 2027'],
    ['Career goal', 'Entry-level Full Stack Developer'],
    ['GitHub', 'github.com/ksingh99-ux'],
    ['Email', 'ksingh99@academic.rrc.ca'],
  ] as [string, string][],
};

export const projects: Project[] = [
  {
    title: 'UI Garden Component Library',
    description:
      'A reusable React component library with buttons, cards, tables, dropdowns and more. Every component has Storybook stories and unit tests. The components on this website come from this library.',
    image: '/images/ui-garden.svg',
    link: 'https://github.com/ksingh99-ux/singh_karanpreet_ui_garden',
    tags: ['React', 'TypeScript', 'Storybook', 'styled-components', 'Jest', 'Docker'],
  },
  {
    title: 'Developer Portfolio',
    description:
      'This website. A Create React App site built from my component library, checked with ESLint, Prettier and Husky, tested in a GitHub Actions pipeline and served from a Docker container.',
    image: '/images/portfolio.svg',
    link: 'https://github.com/ksingh99-ux/singh_karanpreet_coding_assignment14',
    tags: ['React', 'TypeScript', 'React Router', 'Docker', 'GitHub Actions'],
  },
  {
    title: 'Auto Depot E-Commerce Store',
    description:
      'An online store for a fictional auto parts shop, built as the final project for my Ruby on Rails e-commerce course.',
    image: '/images/auto-depot.svg',
    link: 'https://github.com/ksingh99-ux',
    tags: ['Ruby on Rails', 'Ruby', 'HTML', 'CSS'],
  },
  {
    title: 'Star Wars Data App',
    description:
      'A Ruby on Rails application built with data from the Star Wars API, with models, associations and pages to browse the data.',
    image: '/images/star-wars.svg',
    link: 'https://github.com/ksingh99-ux',
    tags: ['Ruby on Rails', 'Ruby', 'REST API'],
  },
  {
    title: 'Flask and Dash Interactive APIs',
    description:
      'A Flask REST API with a route that turns text into ASCII art using the pyfiglet package, plus a Dash dashboard that visualizes City of Winnipeg Open Data.',
    image: '/images/flask-dash.svg',
    link: 'https://github.com/ksingh99-ux',
    tags: ['Python', 'Flask', 'Dash', 'pyfiglet'],
  },
];

export const skillsDescription = [
  'During my program I have worked on both the front end and the back end of web applications. On the front end I build responsive user interfaces with React and TypeScript. On the back end I have built server-side applications and APIs with Ruby on Rails and Python.',
  'I also care about code quality and delivery, so I use linting, formatting, unit testing, Git hooks, Docker and CI/CD pipelines in my projects.',
];

export const skills: Skill[] = [
  { name: 'JavaScript', category: 'Language', usedIn: 'React projects and web courses' },
  { name: 'TypeScript', category: 'Language', usedIn: 'UI Garden, this portfolio' },
  { name: 'HTML', category: 'Language', usedIn: 'All web projects' },
  { name: 'CSS', category: 'Language', usedIn: 'All web projects' },
  { name: 'Ruby', category: 'Language', usedIn: 'Auto Depot, Star Wars Data App' },
  { name: 'Python', category: 'Language', usedIn: 'Flask and Dash assignment' },
  { name: 'SQL', category: 'Language', usedIn: 'Rails databases' },
  { name: 'React', category: 'Framework / Library', usedIn: 'UI Garden, this portfolio' },
  {
    name: 'Ruby on Rails',
    category: 'Framework / Library',
    usedIn: 'Auto Depot, Star Wars Data App',
  },
  { name: 'Flask', category: 'Framework / Library', usedIn: 'Flask and Dash assignment' },
  { name: 'Dash', category: 'Framework / Library', usedIn: 'Flask and Dash assignment' },
  {
    name: 'styled-components',
    category: 'Framework / Library',
    usedIn: 'UI Garden, this portfolio',
  },
  { name: 'React Router', category: 'Framework / Library', usedIn: 'This portfolio' },
  {
    name: 'Jest and React Testing Library',
    category: 'Framework / Library',
    usedIn: 'Component unit tests',
  },
];

export const tools: SetupItem[] = [
  { name: 'Git and GitHub', purpose: 'Version control and hosting my code' },
  {
    name: 'GitHub Actions',
    purpose: 'CI/CD pipeline that lints, tests and builds my code',
  },
  { name: 'Docker', purpose: 'Packaging and running apps in containers' },
  { name: 'Storybook', purpose: 'Building and documenting UI components' },
  { name: 'ESLint and Prettier', purpose: 'Finding code problems and formatting code' },
  { name: 'Husky', purpose: 'Running checks before every commit' },
  { name: 'npm', purpose: 'Installing packages and running scripts' },
  { name: 'VS Code', purpose: 'My main code editor' },
];

export const resources: Resource[] = [
  {
    title: 'React Documentation',
    image: '/images/res-react.svg',
    summary:
      'The official React docs. I used the Learn section to understand components, props, state and hooks.',
    link: 'https://react.dev',
  },
  {
    title: 'Storybook Docs',
    image: '/images/res-storybook.svg',
    summary:
      'Guides for writing stories, using args and controls, and documenting components with autodocs.',
    link: 'https://storybook.js.org/docs',
  },
  {
    title: 'Docker Docs',
    image: '/images/res-docker.svg',
    summary:
      'Reference for writing Dockerfiles, multi-stage builds and running containers.',
    link: 'https://docs.docker.com',
  },
  {
    title: 'MDN Web Docs',
    image: '/images/res-mdn.svg',
    summary: 'My go-to reference for HTML, CSS and JavaScript.',
    link: 'https://developer.mozilla.org',
  },
  {
    title: 'GitHub Actions Docs',
    image: '/images/res-actions.svg',
    summary: 'How to write workflows that lint, test and build code on every push.',
    link: 'https://docs.github.com/en/actions',
  },
  {
    title: 'styled-components',
    image: '/images/res-styled.svg',
    summary: 'Docs for writing CSS inside React components and styling them with props.',
    link: 'https://styled-components.com/docs',
  },
  {
    title: 'React Router',
    image: '/images/res-router.svg',
    summary: 'Client-side routing library used for the pages of this portfolio.',
    link: 'https://reactrouter.com',
  },
];

export const vscodeExtensions: SetupItem[] = [
  { name: 'ESLint', purpose: 'Shows code problems while I type' },
  { name: 'Prettier - Code formatter', purpose: 'Formats my code automatically on save' },
  { name: 'GitLens', purpose: 'Shows Git history and who changed each line' },
  { name: 'Docker', purpose: 'Helps write Dockerfiles and manage containers' },
  {
    name: 'ES7+ React/Redux/React-Native snippets',
    purpose: 'Shortcuts for common React code',
  },
  {
    name: 'vscode-styled-components',
    purpose: 'Syntax highlighting for styled-components CSS',
  },
  { name: 'Ruby LSP', purpose: 'Ruby and Rails language support' },
  { name: 'Python', purpose: 'Python language support and debugging' },
];

export const vscodeSettings = `{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": { "source.fixAll.eslint": "explicit" },
  "editor.fontFamily": "'Cascadia Code', Consolas, monospace",
  "editor.fontLigatures": true,
  "editor.fontSize": 15,
  "editor.tabSize": 2,
  "files.autoSave": "onFocusChange",
  "terminal.integrated.defaultProfile.windows": "PowerShell"
}`;

export const terminalSetup: SetupItem[] = [
  { name: 'Windows Terminal', purpose: 'Main terminal app, with a tab for each shell' },
  { name: 'PowerShell', purpose: 'Default shell for npm, Git and Docker commands' },
  { name: 'Git Bash', purpose: 'Bash commands on Windows' },
  { name: 'WSL 2 (Ubuntu)', purpose: 'Linux environment that Docker Desktop runs on' },
  { name: 'Node.js and npm', purpose: 'Runs React, Storybook and the tests' },
  { name: 'Docker Desktop', purpose: 'Builds and runs the portfolio container' },
];

export const fontSample = `const greet = (name: string) => {
  if (name !== '') {
    return 'Hello, ' + name + '!';
  }
};
// 0O 1lI {} [] => !== >=`;

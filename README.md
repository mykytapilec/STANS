# Smart Traffic-Aware Navigation System (STANS)

A traffic-aware navigation and graph analysis application that helps users explore road networks, evaluate route options, and understand how traffic conditions and blockades affect network connectivity.

## Overview

STANS is an interactive application for building, visualizing, and analyzing weighted graphs representing transportation networks.

The application provides several graph algorithms and visualization tools to explore network structures, compare algorithm performance, and calculate routes based on edge weights.

The project demonstrates practical applications of graph theory and data structures in navigation and network analysis.

## Project Roadmap

The project is based on the [STANS Navigation and Deployment Roadmap](https://roadmap.sh/projects/stans-navigation-deployment), which defines the project requirements, development goals, and implementation tasks.

## Features

- **Graph Visualization** — Interactive 2D and 3D graph visualization with traffic-aware edge coloring.
- **Algorithm Comparison** — Side-by-side comparison of Kruskal's, Prim's, and Dijkstra's algorithms.
- **Route Calculator** — Calculate shortest paths between selected nodes.
- **Graph Builder** — Create and customize graphs with nodes, edges, distances, and traffic conditions.
- **Graph Templates** — Load predefined network topologies, including Grid, Tree, Complete, Bipartite, and Star.
- **Performance Benchmarking** — Measure and compare graph algorithm execution times.
- **Graph Metrics** — Analyze degree distribution, clustering coefficient, and betweenness centrality.
- **Interactive Tutorial** — Learn how to use the application through a step-by-step guide.
- **Import and Export** — Import and export graph data using JSON and CSV formats.

## Algorithms

STANS implements and visualizes several graph algorithms:

| Algorithm | Purpose |
|---|---|
| Kruskal's | Find a minimum spanning tree using edge weights. |
| Prim's | Find a minimum spanning tree by progressively expanding a connected tree. |
| Dijkstra's | Find shortest paths from a source node using non-negative edge weights. |

The algorithms serve different purposes: minimum spanning tree algorithms optimize overall network connectivity, while Dijkstra's algorithm calculates shortest paths.

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Three.js
- Framer Motion
- Recharts

### Infrastructure and Deployment

- Node.js 22
- npm
- Docker
- Nginx
- GitHub Actions
- GitHub Container Registry (GHCR)
- Cloudflare Pages

## Demo

**Live application:** https://stans.pages.dev

**Demo video:**

https://github.com/user-attachments/assets/316df9d7-7e5a-47f3-9cdd-c0bae09110ae

## Getting Started

### Prerequisites

- Node.js 22 or later
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/mykytapilec/STANS.git
cd STANS
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Vite will display the local development URL in the terminal.

### Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Build the application for production. |
| `npm run preview` | Preview the production build locally. |

## Docker

STANS can also be built and run as a Docker container.

### Build the image

```bash
docker build -t stans:local .
```

### Run the container

```bash
docker run -d \
  --name stans \
  -p 8080:80 \
  stans:local
```

Open the application:

http://localhost:8080

### Check container health

```bash
docker inspect \
  --format='{{.State.Status}} {{.State.Health.Status}}' \
  stans
```

The Docker image uses Nginx to serve the production build and includes a container health check.

## CI/CD and Deployment

The project uses GitHub Actions to automate validation and Docker image publishing.

### Continuous Integration

The CI workflow runs on:

- Pushes to the `dev` branch.
- Pull requests targeting the `dev` branch.

It performs the following steps:

1. Checks out the repository.
2. Sets up Node.js 22.
3. Installs dependencies using `npm ci`.
4. Runs ESLint.
5. Builds the application.

### Docker Image Publishing

The Docker Publish workflow runs when changes are pushed to `dev`.

It:

1. Builds the production Docker image.
2. Publishes the image to GitHub Container Registry.
3. Creates `latest` and short commit SHA tags.
4. Builds multi-platform images for `linux/amd64` and `linux/arm64`.

Container image:

`ghcr.io/mykytapilec/stans`

### Cloudflare Pages

The frontend application is deployed to Cloudflare Pages.

- **Production branch:** `dev`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Live URL:** https://stans.pages.dev

Cloudflare Pages automatically creates preview deployments for pull requests and production deployments for updates to the configured production branch.

## Course Information

- **Course:** Data Structures and Algorithms
- **Class:** BSE-3(B)
- **University:** Bahria University, Karachi Campus
- **Course Instructor:** Engr. Majid Kalim
- **Lab Instructor:** Engr. Saniya Sarim

## License

This project was developed as part of the Data Structures and Algorithms course at Bahria University.

No separate open-source license has been specified.

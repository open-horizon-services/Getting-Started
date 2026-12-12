# Node UI for Locally Running Open Horizon Services

A Node.js-based user interface for managing and monitoring Open Horizon services running locally on edge devices.

## Overview

This service provides a web-based UI accessible at `http://<edge-node-ip>:3000` that displays the status of locally running Open Horizon services and allows basic management operations.

## Prerequisites

- Docker (for containerized deployment)
- Open Horizon edge node agent installed and registered with a Management Hub

## Local Development

### Build the container

```bash
make build
```

### Run locally

```bash
make run
```

The UI will be available at `http://localhost:3000`

### Stop the running container

```bash
make stop
```

## Makefile Targets

| Target | Description |
|--------|-------------|
| `init` | Mostly used for operator services to create scaffolding |
| `build` | Build the Docker container |
| `dev` | Open a shell in the container for development |
| `run` | Run the container locally |
| `stop` | Stop and remove the container |
| `test` | Run tests (assumes container is running) |
| `push` | Push the container image to a Docker registry |
| `publish` | Verify and publish the service to Horizon |
| `clean` | Stop and remove the container image |
| `distclean` | Remove all containers and images, prune Docker resources |

## Publishing to Horizon

After building the image, publish the service to your Horizon Management Hub:

```bash
make publish
```

This uses the `service.json` file to register the service with the exchange.

## Service Definition

The `service.json` file defines the service properties including:
- Service name and version
- Architecture and resource requirements
- Port mappings for the UI
- Docker image information

## License

MIT

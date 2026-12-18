# Building Telentir Voice Observability Dashboard with Telentir

## Introduction
This article walks you through the development of the Telentir Voice Observability Dashboard. It covers observability patterns for Telentir voice agents and conversational workflows.

## Project Overview
The project visualizes call lifecycle, latency, failures, routing, and integration activity without hiding raw operational state.

## Features
- Call volume
- Call states
- Latency metrics
- Failure counts
- Routing outcomes
- Raw event drilldown

## Installation
To get started, clone the repository and install the dependencies:
```bash
git clone <repository-url>
cd telentir-observability-dashboard
npm install
```

## Environment Variables
Ensure to set up the necessary environment variables in your `.env` file.

## API Usage
Make sure you have the required API access through the Telentir API.

## Code Examples
Example of rendering the main component:
```javascript
import { render } from 'react';
import App from './App';

render(<App />, document.getElementById('root'));
```

## Testing
The project uses Jest for testing. To run the tests, use:
```bash
npm run test
```

## Conclusion
This project provides insights into call states and performance metrics for voice applications. It's built on the foundation of Telentir's robust API structure.
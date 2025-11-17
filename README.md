# CopilotKit <> ADK Starter

This is a starter template for building AI agents using Google's [ADK](https://google.github.io/adk-docs/) and [CopilotKit](https://copilotkit.ai). It provides a modern Next.js application with an integrated investment analyst agent that can research stocks, analyze market data, and provide investment insights.

## Prerequisites

- Node.js 18+
- Python 3.12+
- Google Makersuite API Key (for the ADK agent) (see https://makersuite.google.com/app/apikey)
- Any of the following package managers:
  - pnpm (recommended)
  - npm
  - yarn
  - bun

> **Note:** This repository ignores lock files (package-lock.json, yarn.lock, pnpm-lock.yaml, bun.lockb) to avoid conflicts between different package managers. Each developer should generate their own lock file using their preferred package manager. After that, make sure to delete it from the .gitignore.

## Getting Started

1. Install dependencies using your preferred package manager:
```bash
# Using pnpm (recommended)
pnpm install

# Using npm
npm install

# Using yarn
yarn install

# Using bun
bun install
```

2. Install Python dependencies for the ADK agent:
```bash
# Using pnpm
pnpm install:agent

# Using npm
npm run install:agent

# Using yarn
yarn install:agent

# Using bun
bun run install:agent
```

> **Note:** This will automatically setup a `.venv` (virtual environment) inside the `agent` directory.
>
> To activate the virtual environment manually, you can run:
> ```bash
> source agent/.venv/bin/activate
> ```

3. Configure environment variables:

**REQUIRED:** Create a `.env.local` file in the project root with the following variables:

```bash
# ADK Agent Configuration
# REQUIRED: These must be set for the application to work

# URL of your ADK agent or proxy server
NEXT_PUBLIC_ADK_SERVER_URL=http://localhost:8000

# Your ADK agent's app name (must match your agent configuration)
NEXT_PUBLIC_ADK_AGENT_ID=proverbs_app
```

> **Note:** A `.env.example` file is provided as a template. You can copy it:
> ```bash
> cp .env.example .env.local
> ```
>
> **For using with a remote ADK agent or proxy:**
> - Change `NEXT_PUBLIC_ADK_SERVER_URL` to your deployed agent URL or proxy URL
> - Change `NEXT_PUBLIC_ADK_AGENT_ID` to match your agent's app name
> - See the [adk-agui-proxy](../adk-agui-proxy/) folder for connecting to deployed ADK agents

4. Set up your Google API key:
```bash
export GOOGLE_API_KEY="your-google-api-key-here"
```

5. Start the development server:
```bash
# Using pnpm
pnpm dev

# Using npm
npm run dev

# Using yarn
yarn dev

# Using bun
bun run dev
```

This will start both the UI and agent servers concurrently.

## Configuration

This project requires environment variables to be set in `.env.local`:

- **`NEXT_PUBLIC_ADK_SERVER_URL`** (Required): URL of your ADK agent or proxy server
  - Bundled agent: `http://localhost:8000`
  - Local proxy: `http://127.0.0.1:8002` 
  - Deployed agent: `https://your-agent.run.app`

- **`NEXT_PUBLIC_ADK_AGENT_ID`** (Required): Your ADK agent's app name
  - Must match the `app_name` in your ADK agent code
  - Bundled agent default: `proverbs_app`
  - If using proxy, must match `REMOTE_ADK_APP_NAME` in proxy's `.env.proxy`

- **`PORT`** (Optional): Next.js development server port
  - Default: `3000`
  - Change if you need the UI on a different port

## Available Scripts
The following scripts can also be run using your preferred package manager:
- `dev` - Starts only the UI server (recommended when using external agent/proxy)
- `dev:with-agent` - Starts both UI and bundled agent servers
- `dev:debug` - Starts development servers with debug logging enabled
- `dev:ui` - Starts only the Next.js UI server
- `dev:agent` - Starts only the ADK agent server
- `build` - Builds the Next.js application for production
- `start` - Starts the production server
- `lint` - Runs ESLint for code linting
- `install:agent` - Installs Python dependencies for the agent

## Documentation

The main UI component is in `src/app/page.tsx`. You can:
- Modify the theme colors and styling
- Add new frontend actions
- Customize the CopilotKit sidebar appearance

## 📚 Documentation

- [ADK Documentation](https://google.github.io/adk-docs/) - Learn more about the ADK and its features
- [CopilotKit Documentation](https://docs.copilotkit.ai) - Explore CopilotKit's capabilities
- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API


## Contributing

Feel free to submit issues and enhancement requests! This starter is designed to be easily extensible.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Troubleshooting

### Missing Environment Variables
If you see errors about missing environment variables:
1. Make sure `.env.local` exists in the project root
2. Verify both `NEXT_PUBLIC_ADK_SERVER_URL` and `NEXT_PUBLIC_ADK_AGENT_ID` are set
3. Restart the Next.js server after changing environment variables

### Agent Connection Issues
If you see "I'm having trouble connecting to my tools", make sure:
1. The ADK agent/proxy is running and accessible at the URL in `NEXT_PUBLIC_ADK_SERVER_URL`
2. Your Google API key is set correctly
3. The agent ID in `.env.local` matches your agent's app name
4. Check the terminal logs for connection errors

### Python Dependencies
If you encounter Python import errors:
```bash
cd agent
pip install -r requirements.txt
```
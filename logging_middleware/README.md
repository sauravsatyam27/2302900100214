# Shared Logging Middleware

A highly flexible and reusable logging package designed for both browser (frontend) and Node.js (backend) environments.

## Features

- **Validation**: Strict schema verification for stack environments, severity levels, component labels, and description content.
- **Dynamic Config**: Automatically reads server coordinates and credentials from standard environment variables (Vite-specific `import.meta.env` and Node-specific `process.env`).
- **Axios-driven**: Sends reliable asynchronous POST logging events to evaluation service endpoints.

## API

### `Log(stack, level, packageName, message)`

#### Parameters

- **`stack`** (`string`): Target execution environment. Allowed values: `'frontend'`, `'backend'`.
- **`level`** (`string`): Severity index. Allowed values: `'debug'`, `'info'`, `'warn'`, `'error'`, `'fatal'`.
- **`packageName`** (`string`): The module, component, or file producing the logging event.
- **`message`** (`string`): Explicit, descriptive message text.

#### Config via Environment Variables

The package utilizes the following environment variables:
- `VITE_LOG_API_URL` or `LOG_API_URL`: Root path of the logging endpoint (Defaults to `http://4.224.186.213/evaluation-service`).
- `VITE_LOG_API_TOKEN` or `LOG_API_TOKEN`: The evaluation server token.

## Usage

```javascript
import { Log } from '../../logging_middleware';

await Log(
  'frontend',
  'info',
  'DashboardComponent',
  'User successfully changed priority Top N limit to Top 20'
);
```

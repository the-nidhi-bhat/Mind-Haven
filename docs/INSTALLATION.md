# Windows installation

Follow the [PowerShell setup](../README.md#getting-started). Confirm node --version reports v24 and run npm ci from the folder containing package-lock.json. If stale npm metadata reports a missing published version, retry npm ci --prefer-online. Keep the lockfile. Run npm run dev for development or npm run build followed by npm run start for a production-mode check.

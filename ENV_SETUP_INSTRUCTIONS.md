# IMPORTANT: Create .env File

The frontend needs a `.env` file to configure the backend API URL.

## Steps:

1. Create a new file named `.env` in the `frontend` directory (same level as package.json)

2. Add the following content:
```
REACT_APP_API_URL=http://localhost:8080
```

3. Save the file

4. Restart the React development server if it's already running

**Note:** The `.env` file is in `.gitignore` for security reasons, so it won't be committed to git.

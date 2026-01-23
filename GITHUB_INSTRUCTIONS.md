# How to Push Code to GitHub

This guide explains how to save your changes and upload them to your GitHub repository.

## Standard Workflow

Whenever you make changes to your code (edit files, add images, etc.), follow these three steps to push them to GitHub:

### 1. Stage Your Changes
This tells Git which files you want to include in your update.
```bash
git add .
```

### 2. Commit Your Changes
This saves a "snapshot" of your changes with a description. Replace the message in quotes with a brief description of what you did.
```bash
git commit -m "Describe your changes here"
```
*Example: `git commit -m "Updated contact section layout"`*

### 3. Push to GitHub
This uploads your commits to the remote repository on GitHub.
```bash
git push
```

---

## Common Commands

- **Check Status:** See which files have been modified.
  ```bash
  git status
  ```

- **Check Logs:** See your history of commits.
  ```bash
  git log
  ```

## Troubleshooting

- **If `git push` fails:**
  If you see an error saying "updates were rejected" (usually happens if you changed something on GitHub directly), you need to pull the changes first:
  ```bash
  git pull
  ```
  Then try pushing again.

- **If you are asked to login:**
  On Windows, a window should pop up asking you to sign in with your browser. If not, you may need to generate a Personal Access Token on GitHub and use that as your password.

# Setup guide: Git, GitHub and Node.js

Do the parts you need, in order. You do not need Node.js for the exercises.

Type commands in the VS Code terminal: **Terminal > New Terminal**.

## 1. Install Git

**Mac**

1. Type `git --version`.
2. If you see a version number, Git is ready.
3. If a window offers to install developer tools, choose **Install** and wait. It can take a while.

**Windows**

1. Download Git from https://git-scm.com/download/win
2. Run the installer and keep the default options.
3. Restart VS Code, then type `git --version`.

## 2. Tell Git who you are

Do this once per computer.

```
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Your name and email are saved in every commit. In a public project, anyone can see them.
To hide your real email, use the private address that GitHub gives you under **Settings > Emails**.

## 3. Save your project with Git

Open only your own project folder in VS Code (**File > Open Folder**), then:

```
git init -b main
git add .
git commit -m "Add my profile page"
```

After that, repeat this each time something works:

```
git add .
git commit -m "Say what you changed"
```

| Command | What it does |
|---|---|
| `git status` | Shows which files changed |
| `git diff` | Shows exactly what changed |
| `git log --oneline` | Lists your save points |
| `git restore index.html` | Puts a file back to its last saved version |

`git restore` throws away your changes to that file for good, so look at `git diff` first.
If the terminal fills up and seems stuck, press `q`.

## 4. Send it to GitHub

1. Create a free account at https://github.com
2. In VS Code, open **Source Control** and click **Publish Branch**.
3. Sign in through the browser when asked.
4. Choose the public option if you want to put the page online. Anyone can see a public project, so leave out private details.

For later changes, commit and then type `git push`.

## 5. Put your page online

1. Open your repository on github.com.
2. Go to **Settings**, then **Pages**.
3. Under **Source**, choose **Deploy from a branch**.
4. Under **Branch**, choose **main** and click **Save**.
5. Wait up to 10 minutes, then refresh to see your link.

`index.html` must be at the top level of the project, not inside another folder.

## 6. Install Node.js (for later)

Node.js runs JavaScript outside the browser. You need it for back end work and for tools like React.
npm comes with it and installs code that other people have shared.

1. Go to https://nodejs.org/en/download
2. Download the installer for your computer. Choose the version marked **LTS**.
3. Run it and keep the default options.
4. Restart VS Code, then check both:

```
node --version
npm --version
```

On Windows, if npm says that running scripts is disabled, open a **Command Prompt** terminal
from the arrow next to the **+** in the terminal panel, and try again.

**Try it**

Make a file called `hello.js`:

```js
console.log("Hello from Node!");
```

Run it:

```
node hello.js
```

There is no page here, so `document` does not exist in Node.

**npm basics**

| Command | What it does |
|---|---|
| `npm init -y` | Creates `package.json`, which describes your project |
| `npm install package-name` | Adds a package to your project |

Packages go into a folder called `node_modules`. It gets very big, so never commit it.
Make a file called `.gitignore` with this one line:

```
node_modules/
```

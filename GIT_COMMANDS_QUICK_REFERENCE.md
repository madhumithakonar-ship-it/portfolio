# ⚡ Quick Git & GitHub Commands - Copy & Paste Ready

## 🎯 ONE-TIME SETUP

### Step 1: Configure Git
```powershell
git config --global user.name "Madhumitha Konar"
git config --global user.email "your-email@gmail.com"
```

### Step 2: Initialize Repository
```powershell
cd "c:\Users\venikonar\portfolio"
git init
git add .
git commit -m "Initial portfolio commit - Ms. Madhumitha Konar"
```

### Step 3: Connect to GitHub
```powershell
# REPLACE YOUR_USERNAME with your actual GitHub username
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

---

## 📤 PUSH CHANGES TO GITHUB (Do this after any update)

```powershell
cd "c:\Users\venikonar\portfolio"
git add .
git commit -m "Update: Your description here"
git push origin main
```

### Examples:
```powershell
git commit -m "Update: Fix skills section visibility"
git commit -m "Add: New project to portfolio"
git commit -m "Update: Profile image"
git commit -m "Fix: Mobile responsive design"
```

---

## 🔍 CHECK GIT STATUS

```powershell
# See what files changed
git status

# See recent commits
git log --oneline

# See what's different
git diff
```

---

## 🌐 GITHUB PAGES SETUP

After pushing to GitHub:

1. Go to: https://github.com/YOUR_USERNAME/portfolio/settings/pages
2. Set Branch to: **main**
3. Set Folder to: **/ (root)**
4. Click Save

Your site will be live at:
```
https://YOUR_USERNAME.github.io/portfolio
```

---

## 📋 COMMON COMMANDS

```powershell
# Check git version
git --version

# List all commits
git log

# Show file changes in last commit
git show

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1

# See branch information
git branch

# Create new branch
git checkout -b feature-name

# Switch branch
git checkout main

# View remote info
git remote -v
```

---

## ✅ QUICK WORKFLOW AFTER INSTALL

1. **Install Git** from https://git-scm.com
2. **Restart PowerShell/VS Code**
3. **Run Setup Commands** (Step 1-3 above)
4. **Create GitHub Repo** at https://github.com/new
5. **Push to GitHub** (Step 3 above)
6. **Enable Pages** (See GitHub Pages Setup)
7. **Visit Your Site** at https://YOUR_USERNAME.github.io/portfolio ✅

---

## 🎬 DEMO WORKFLOW

```powershell
# You made changes to your portfolio...

# 1. Check what changed
git status

# 2. Add everything
git add .

# 3. Describe your changes
git commit -m "Update: Added 3 new projects"

# 4. Upload to GitHub
git push origin main

# 5. Visit your site (updated automatically!)
# https://YOUR_USERNAME.github.io/portfolio
```

---

## 🚨 IF SOMETHING GOES WRONG

### Forgot to add files
```powershell
git add .
git commit --amend --no-edit
git push origin main -f
```

### Want to revert changes
```powershell
git reset --hard HEAD~1
```

### Check your remote
```powershell
git remote -v
# Should show:
# origin  https://github.com/YOUR_USERNAME/portfolio.git (fetch)
# origin  https://github.com/YOUR_USERNAME/portfolio.git (push)
```

---

## 📱 VERIFY DEPLOYMENT

After running `git push`, check:

1. **GitHub Repo:** https://github.com/YOUR_USERNAME/portfolio
   - ✅ See your files online
   - ✅ See commit history
   
2. **Live Site:** https://YOUR_USERNAME.github.io/portfolio
   - ✅ Portfolio loads
   - ✅ Images display
   - ✅ Text is readable
   - ✅ Mobile works
   
3. **Check commits:**
   ```powershell
   git log --oneline
   ```

---

## 💾 BACKUP COMMANDS

```powershell
# Clone your portfolio elsewhere
git clone https://github.com/YOUR_USERNAME/portfolio.git backup-folder

# Push to multiple locations
git remote add backup https://github.com/USERNAME/backup-repo.git
git push backup main
```

---

## 🔒 PERSONAL ACCESS TOKEN (If needed)

1. Go to: https://github.com/settings/tokens
2. Click: "Generate new token"
3. Select: ✅ `repo` scope
4. Copy token (save somewhere safe!)
5. Use as password when `git push` asks

---

## 📞 IF GIT IS NOT FOUND

After installation, try:
1. Restart PowerShell
2. Restart VS Code
3. Check: `git --version`
4. If still not working, reinstall Git from https://git-scm.com

---

## 🎉 YOU'RE LIVE!

Your portfolio is now:
- 📍 Version controlled with git
- 🌐 Hosted on GitHub Pages (free!)
- 🚀 Accessible 24/7 from anywhere
- 📈 Ready to share with employers

**Share Your Portfolio Link:**
```
https://YOUR_USERNAME.github.io/portfolio
```

---

## 📚 HELPFUL LINKS

- Install Git: https://git-scm.com
- GitHub: https://github.com
- GitHub Pages: https://pages.github.com
- Git Docs: https://git-scm.com/docs

---

**Created:** January 18, 2026
**Ready to Deploy:** ✅

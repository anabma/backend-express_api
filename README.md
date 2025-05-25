[Backend deployment ](https://the-players-academy-group-7-main.cc25.chasacademy.dev)

**WORKFLOW FOR THE PLAYERS ACADEMY**
____

* **Only Merge Requests (MRs) are allowed to modify the main branch. Keep it clean and organized.**

* Always delete the feature branch after merging and squash your commits to keep the history clean.

**Steps:**
- **Clone the repository:**

`git clone https://git.chasacademy.dev/chas-challenge-2025/group-7/backend/express_api`

- **Create a new feature branch:**

`git checkout -b new-feature`
****
 -  Develop and test locally on your feature branch.

 - **Run tests or start the app locally to ensure everything is working:**

```
npm install
npm run dev 
```

****

- **Push your branch and create a Merge Request (MR):**

`git push origin new-feature`

 - Once pushed, go to GitLab and create a Merge Request from your feature branch to main.

- Start the pipeline automatically when the MR is created. You don’t need to trigger it manually.

- Draft the MR until your feature is complete. In the GitLab MR settings:

*_Mark it as "Draft" to indicate it’s still in progress._*
- **Select "SQUASH COMMITS" and "DELETE SOURCE BRANCH" to maintain a clean commit history.**
****
- **After pushing your changes, switch back to main and pull the latest changes:**

`git checkout main`

`git pull origin main`

**- Final Steps:**
_If everything works as expected, change the MR status from **"Draft"** to **"Ready"** and merge it into main._
****
* _Note: Always ask Kia or Anab for assistance if you run into issues._

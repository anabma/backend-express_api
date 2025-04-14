_GUIDANCE FOR THIS REPO_

* **Only Merge Requests (MRs) are allowed to modify the main branch. Keep it clean and organized.**
****
* Always delete the feature branch after merging and squash your commits to keep the history clean.

**Steps:**
- **Clone the repository:**

_git clone_ https://git.chasacademy.dev/chas-challenge-2025/group-7/backend/express_api

- **Create a new feature branch:**

_git checkout -b new-feature_
****
 - Develop and test locally on your feature branch.

 - **Run tests or start the app locally to ensure everything is working:**


_npm run dev_
****

- **Push your branch and create a Merge Request (MR):**

_git push origin new-feature_

 - Once pushed, go to GitLab and create a Merge Request from your feature branch to main.

- Start the pipeline automatically when the MR is created. You don’t need to trigger it manually.

- Draft the MR until your feature is complete. In the GitLab MR settings:

*_Mark it as "Draft" to indicate it’s still in progress._*
- **Select "SQUASH COMMITS" and "DELETE SOURCE BRANCH" to maintain a clean commit history.**
****
- **After pushing your changes, switch back to main and pull the latest changes:**

_git checkout main_

_git pull origin main_

**- Final Steps:**
_If everything works as expected, change the MR status from **"Draft"** to **"Ready"** and merge it into main._
****
* _Note: Always ask Kian or Anab for assistance if you run into issues._
>>>>>>> README.md

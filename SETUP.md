# One-time setup for the "Edit my website" login  (~10 minutes, free)

Result: your sister opens  https://YOUR-SITE/#/admin , logs in, edits plain forms,
presses "Publish changes", and the live site updates by itself. No coding.

## 1. Create a Firebase project
1. Go to https://console.firebase.google.com and sign in with any Google account.
2. "Create a project" -> name it e.g. `pahuni-portfolio` -> turn Google Analytics OFF -> Create.

## 2. Create her login
1. Left menu: Build -> Authentication -> Get started -> choose **Email/Password** -> Enable -> Save.
2. Users tab -> **Add user** -> her email + a password (she can change it later with "Forgot password?").
3. Copy the **User UID** shown in that row (a long code). You need it in step 4.
   (Optional but nice: Authentication -> Settings -> User actions -> untick "Enable create (sign-up)".)

## 3. Create the database
Build -> Firestore Database -> Create database -> pick the region closest to you -> **Production mode** -> Create.

## 4. Lock it so only she can edit
Firestore -> **Rules** tab -> replace everything with the contents of `firestore.rules`,
but swap `PASTE_HER_USER_UID_HERE` for the UID from step 2 -> **Publish**.

## 5. Connect the site
1. Project settings (gear icon) -> General -> "Your apps" -> click the **</>** (Web) icon -> any nickname -> Register app.
2. Copy `apiKey` and `projectId` from the code it shows.
3. Open `site/config.js` in Notepad and paste them in:
       window.SITE_CONFIG = { apiKey: 'AIza...', projectId: 'pahuni-portfolio' }
4. (Optional) add  adminEmail: 'her@email.com'  so the login box is pre-filled.

## 6. Put the site online
Upload the whole **site** folder (it has index.html AND config.js) to Netlify Drop
(app.netlify.com/drop) or any static host. Open  https://YOUR-SITE/#/admin  and log in.

First publish: just press "Publish changes" once. From then on every edit goes live automatically.

## Good to know
- Visitors see edits on their next page load. Content is cached in their browser for speed and refreshed each visit.
- "Undo last publish" in the editor restores the previous version.
- Unpublished edits are kept on her computer if she closes the tab by accident.
- If the database is empty or unreachable, the site falls back to the built-in content, so it never goes blank.
- Free tier (Spark plan) is far more than a portfolio needs.

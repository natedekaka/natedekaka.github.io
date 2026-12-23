# Project Release & Career-Readiness Checklist — Grade XII

From the article "Cybersecurity for Students: Grade XII — Projects, Collaboration & College/Career Readiness".

## A. Before pushing to a repository

- [ ] Read `git diff` and the list of files about to be uploaded.
- [ ] No API key, token, password, or `.env` file.
- [ ] `.gitignore` includes `.env`, `*.key`, and secret folders.
- [ ] `.env.example` contains variable names only.
- [ ] Test data replaced with samples; logs contain no personal data.

## B. If a key was already committed (priority order)

1. Revoke / rotate the key at the provider.
2. Remove the key from the repository **and history** (GitHub Docs guide).
3. Check usage logs and billing/quota.
4. Update `.gitignore` and search for other secrets.
5. Enable secret scanning / push protection & request a review.

## C. Team collaboration

- [ ] Every member uses 2FA.
- [ ] Pull requests are reviewed before merge.
- [ ] Repo permissions follow least privilege.
- [ ] No shared account used for commits.

## D. Devices & networks

- [ ] OS, browser, and dependencies are up to date.
- [ ] Screen lock on and storage encrypted.
- [ ] Important backups on another device + cloud.
- [ ] Careful on public Wi-Fi; avoid sensitive access.

## E. Verifying scholarships / job offers

- [ ] Sender domain matches the official site.
- [ ] No fees requested via personal bank account.
- [ ] No requests for passwords, OTPs, or social account access.
- [ ] Verified through an official site/channel you opened yourself.
- [ ] Keep evidence and report if suspicious.

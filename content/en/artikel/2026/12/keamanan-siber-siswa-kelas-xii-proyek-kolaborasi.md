---
title: "Cybersecurity for Students: Grade XII — Projects, Collaboration & College/Career Readiness"
date: 2026-12-24
publishedAt: "2026-12-23T22:58:31Z"
description: "Grade XII cybersecurity: protecting API keys and code secrets, safe repos and portfolios, device and network hygiene, verifying scholarships/job offers, and incident reporting. With a downloadable checklist."
kelas: "XII"
elemen: "TIK"
topik: ["keamanan-siber", "github", "privasi", "karier"]
tags: ["keamanan-siber", "kelas-xii", "github", "portofolio", "informatika-sma", "literasi-digital"]
sumber:
  - nama: "GitHub Docs - Removing sensitive data from a repository"
    url: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository"
    catatan: "handling sensitive data already committed to a repo; accessed 2026-12-24"
  - nama: "OWASP - Secrets Management Cheat Sheet"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"
    catatan: "application secrets best practices; accessed 2026-12-24"
  - nama: "CISA - Cybersecurity Awareness Month"
    url: "https://www.cisa.gov/cybersecurity-awareness-month"
    catatan: "four core actions and cybersecurity career resources; accessed 2026-12-24"
image: "/images/artikel/keamanan-siber-kelas-xii/cover.svg"
draft: false
lang: en
---

In Grade XII, your work leaves the classroom: a GitHub repo for your portfolio, group projects committed together, scholarship applications, internships, or your first job listing. The wider your footprint, the more points need protecting—not because you should distrust everyone, but because public work and credentials follow different rules.

This article treats **security as part of work quality**: just like clean code and clear documentation.

![Illustration of code secrets, repos and portfolios, devices and networks, and college/career readiness](/images/artikel/keamanan-siber-kelas-xii/cover.svg)

## Learning goals

After this article, you can:

- Separate public code from secrets (API keys, tokens, database passwords).
- Apply `.gitignore`, environment variables, and pre-push checks.
- Name the right steps if a key is accidentally committed.
- Prepare a collaborative repo and portfolio that are safe to share.
- Protect devices and accounts on public Wi-Fi.
- Verify scholarship/job offers and report incidents in an orderly way.

## 1. Code secrets: what must never be committed

| OK to publish | Never publish |
|---|---|
| Source code, documentation, fake sample data | API keys, access tokens, database passwords |
| `.env.example` with variable names only | `.env` with real values |
| Anonymized interface screenshots | Personal test data (student ID, phone, national ID) |
| License and install instructions | `.key` files, private certificates, logs containing tokens |

Use **environment variables** and `.gitignore`:

```text
# .gitignore
.env
*.key
node_modules/
```

```text
# .env (local only, never committed)
API_KEY=...real-value-only-on-your-device...
```

In code, read from the environment instead of hardcoding values:

```python
import os
api_key = os.environ["API_KEY"]
```

> **Important rule:** if a secret was ever committed, **deleting it in the next commit is not enough**. Git history still holds it, and bots scanning public repos find it within minutes.

![Example local .env and .gitignore, plus five steps if a key was committed: rotate, purge history, check logs, fix .gitignore, enable secret scanning](/images/artikel/keamanan-siber-kelas-xii/rahasia-kode.svg)

### If a key leaks

1. **Revoke or rotate the key with the provider** — the most urgent step; assume someone else already used it.
2. Remove it from the repo **and its history** following GitHub Docs (e.g. `git filter-repo` or BFG).
3. Check usage logs and billing/quota on the service.
4. Update `.gitignore` and search for other secrets.
5. Enable *secret scanning* / *push protection* when available, and ask a teammate to review.

## 2. Five checkpoints in the project workflow

![Five checkpoints: before coding, while writing, before push, collaboration, and portfolio publication](/images/artikel/keamanan-siber-kelas-xii/protokol-proyek.svg)

1. **Before coding**: decide which data is sensitive and who may access it.
2. **While writing**: `.gitignore` from the start, validate input, never hardcode secrets.
3. **Before `git push`**: read `git diff` and the list of files going up. Ask yourself, *"Is there a password, token, or a friend's data here?"*
4. **During collaboration**: 2FA for every member, pull-request reviews, least-privilege permissions, no shared accounts.
5. **Before publishing a portfolio**: clean test data, logs, and unnecessary personal information; replace real names/numbers with sample data.

**Portfolio tip**: show your thinking and clean code, not other people's data. School or project names are fine, but avoid posting home addresses, phone numbers, or a full schedule.

## 3. Devices, updates, and public Wi-Fi

CISA's four core actions still apply as you become more independent: avoid and report phishing, use strong passwords, use MFA and a password manager, and **update software**.

- **Update your OS, browser, and project dependencies.** Already-patched vulnerabilities are among the easiest entry points.
- **Lock your screen and encrypt your device** (BitLocker / FileVault / phone encryption), especially when carrying a laptop to campus or work.
- **Public Wi-Fi (cafés, stations, dorms)**: avoid sensitive accounts or transactions when unnecessary; don't connect to networks asking you to install a foreign certificate. If you must, use a trusted institutional network/VPN.
- **Simple 3-2-1 backup**: keep important copies on another device plus cloud, so ransomware or a lost laptop doesn't erase your final project.

## 4. Verifying scholarships, internships, and job offers

Grade XII scams use highly relevant context: "interview call", "scholarship funds need verification", "download onboarding app", or "pay an admin fee".

Warning signs:

- Asking for registration/verification fees via personal transfer.
- Asking for passwords, OTPs, or social account access.
- Sender email domain does not match the official institution/company.
- Interview only via chat, with unusually high pay and no clear process.
- Sending application files containing ID/student numbers to an unclear link.

**The protocol is the same as Grade XI: stop, don't use links from the message, open the official site yourself, confirm via an official channel.** Keep evidence and report scams.

## Common misconceptions

| Misconception | Reality |
|---|---|
| "A private repo means secrets are safe forever" | Anyone with access can see them; keys still belong outside the repo |
| "Deleting the commit removes the secret" | It stays in git history and in other people's clones/caches |
| "The bigger the portfolio the better" | Test data and credentials make a portfolio risky, not better |
| "Café Wi-Fi is safe because there's HTTPS" | Sessions and devices still need protection; avoid sensitive access |
| "Real companies can't be impersonated" | Scammers mimic real companies and universities |

## Project release & career-readiness checklist

- [ ] No API keys, tokens, or passwords in the repo or commit history.
- [ ] `.env` is in `.gitignore`; `.env.example` has no real values.
- [ ] Secret scanning / push protection enabled where available.
- [ ] Test data replaced with samples; logs contain no personal information.
- [ ] All teammates use 2FA; repo permissions match actual needs.
- [ ] OS, browser, and project dependencies are up to date.
- [ ] Device is locked and backed up.
- [ ] You know official channels to verify scholarships/jobs and how to report.

[Download the project release checklist & exercises (Markdown)](/files/keamanan-siber/ceklist-proyek-kelas-xii-en.md)

## Learning videos

[Key Ways to Stay Secure Online (CISA)](https://www.youtube.com/watch?v=BLXWyRhzlQs)

*Video: CISA via YouTube. Accessed 2026-12-24.*

[How to Build a Career in Cybersecurity (CISA)](https://www.youtube.com/watch?v=TwKmY8wu7cQ)

*Video: CISA via YouTube. Accessed 2026-12-24.*

## Exercises

1. Create a `.gitignore` for a fictional project with at least three patterns to ignore.
2. Review one repo or portfolio you made: is there personal data, a token, or a log that should be cleaned?
3. Write a 3-step plan if your API key was committed to a public repo. Put the most urgent step first and explain why.
4. List differences between a legitimate and fake scholarship email based on domain, data requested, and verification path.
5. Design "three checkpoints" for your group project: what to check before push, during review, and before publishing.

## Summary

Security in Grade XII is about **maintaining the boundary between work that may be shared and secrets that must stay private**. Keep keys out of code, build checks into your git workflow, keep devices updated, and verify every offer through official channels. These habits carry straight into college and the workplace.

## References

- GitHub Docs. *Removing sensitive data from a repository*. https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository (accessed 2026-12-24).
- OWASP. *Secrets Management Cheat Sheet*. https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html (accessed 2026-12-24).
- CISA. *Cybersecurity Awareness Month: 4 Core Steps*. https://www.cisa.gov/cybersecurity-awareness-month (accessed 2026-12-24).

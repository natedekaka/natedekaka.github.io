---
title: "Cybersecurity for Students: Passwords, Phishing, and 2FA"
date: 2026-12-23
publishedAt: "2026-12-23T16:54:56Z"
description: "A student cybersecurity guide: strong passwords, 2FA, phishing, a safe phishing simulation, and social media account tips. Includes a downloadable checklist."
kelas: "Umum"
elemen: "TIK"
topik: ["keamanan-siber", "password", "phishing", "2fa"]
tags: ["keamanan-siber", "literasi-digital", "informatika-sma", "keamanan-akun"]
sumber:
  - nama: "CISA - Secure Our World"
    url: "https://www.cisa.gov/secure-our-world"
    catatan: "official guidance; accessed 2026-12-23"
  - nama: "FTC - How To Recognize and Avoid Phishing Scams"
    url: "https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams"
    catatan: "official consumer guidance; accessed 2026-12-23"
  - nama: "NIST - SP 800-63B Digital Identity Guidelines"
    url: "https://pages.nist.gov/800-63-4/sp800-63b.html"
    catatan: "authentication standard; accessed 2026-12-23"
  - nama: "Cloudflare - What is phishing?"
    url: "https://www.cloudflare.com/learning/access-management/phishing-attack/"
    catatan: "phishing types and prevention explainer; accessed 2026-12-23"
image: "/images/artikel/keamanan-siber-siswa-password-phishing-2fa/cover.svg"
draft: false
lang: en
---

You receive a message: *"Your account will be blocked. Verify now by sending the 6-digit code."* The sender uses the name of a service you know. There is a logo, a button, and a slight sense of panic.

Or a scholarship email: *"Congratulations, you were selected! Enter your student ID, password, and OTP code at this link."*

That is phishing: not a message with bad grammar, but one deliberately made to look urgent and trustworthy. The good news: most attacks can be avoided with a few simple habits: unique passwords, 2FA, and the rule "never use a link from an urgent message".

This article is for students (and teachers) who want to protect accounts sensibly, not paranoidly. It includes a practical checklist, a safe phishing simulation, and social media tips.

![Illustration: login with a password and 2FA, an urgent phishing message, and an account security checklist](/images/artikel/keamanan-siber-siswa-password-phishing-2fa/cover.svg)

## Learning goals

After reading this article, you should be able to:

- Explain the three authentication factors and what 2FA means.
- Create and manage strong passwords without memorizing all of them.
- Choose a safer form of 2FA and have a backup plan.
- Recognize the signs of a phishing message.
- Run a safe, educational phishing simulation.
- Configure social media accounts and handle an account that has been taken over.
- Protect personal data when using online services.

## Core concepts

### 1. Three authentication factors

| Factor | Meaning | Examples | Risk |
|---|---|---|---|
| **Something you know** | A secret in your head | Password, PIN | Can be guessed or phished |
| **Something you have** | A device or key | Phone, authenticator, security key, passkey | Can be lost or stolen |
| **Something you are** | A biological trait | Fingerprint, face | Hard to replace if leaked |

**2FA (two-factor authentication)** means using two **different** factors, for example a password (know) + a code from an authenticator app (have).

Password + security question is **not** strong 2FA, because both are "something you know".

![Diagram of the three authentication factors and 2FA options: passkey/security key is most phishing-resistant, then authenticator app, then SMS](/images/artikel/keamanan-siber-siswa-password-phishing-2fa/tiga-faktor.svg)

### 2. Strong passwords

The most useful rules:

- **Length matters more than complexity.** A passphrase of 4–6 random words is stronger and easier to remember than `P@ssw0rd!`.
- **Unique per account.** One password for everything means one breach opens everything.
- **Use a password manager.** It remembers and fills unique passwords for you; you only need to remember one strong master password.
- **Never share it.** Not with friends, not with teachers, not over chat.
- **Never send OTPs.** One-time codes are never requested by a legitimate service through a message or call.
- **Change it if it leaks**, not every month for no reason.
- **Check whether it has appeared in a breach list** (password managers and many services offer this).
- **Use a passkey when available.** Passkeys are designed to resist phishing better than codes typed into a fake site.

NIST SP 800-63B emphasizes multi-factor authentication and phishing-resistant options, especially at higher assurance levels. That matters for school and email accounts.

### 3. Choosing 2FA

| Method | Security | Convenience | Note |
|---|---|---|---|
| **Passkey / security key** | Strongest, phishing-resistant | Good once set up | Needs a device or physical key |
| **Authenticator app (TOTP)** | Strong | Good | Codes can still be phished if typed into a fake site |
| **SMS OTP** | Better than nothing | Very easy | Weakest: codes can be stolen through scams |
| **Email OTP** | Depends on email security | Easy | If email is compromised, every account is at risk |
| **Recovery codes** | Backup | Single use | Store offline, not in an easily accessible screenshot |

Accounts to protect first with 2FA:

1. Primary email (it can reset other accounts).
2. School account.
3. Social media.
4. Digital wallet/bank.
5. Cloud storage.

### 4. Phishing: messages that lure you

Phishing is an attempt to trick people into handing over sensitive information such as passwords, OTPs, card numbers, or personal data. It can arrive by email, SMS, phone, social media, or even a QR code.

Common types:

- **Email phishing**: mass messages imitating a bank, school, or service.
- **Smishing**: via SMS or WhatsApp.
- **Vishing**: via voice calls.
- **Quishing**: via QR codes.
- **Spear phishing**: aimed at a specific person after research.
- **Clone phishing**: imitating a real email you once received.
- **Whaling**: targeting executives or public figures.

Common signs (according to the FTC):

- Claims of suspicious activity or a strange login.
- Claims of an account or payment problem.
- Requests to confirm personal or financial information.
- An invoice you do not recognize.
- A link to make a payment.
- Promises of a government refund or free coupons.
- Generic greetings and an urgent tone.

![Simulated phishing email with six numbered warning signs: odd sender domain, urgent tone, generic greeting, password/OTP request, link button, and suspicious link](/images/artikel/keamanan-siber-siswa-password-phishing-2fa/tanda-phishing.svg)

Often missed: **HTTPS is not proof that a site is genuine.** Check the domain. Attackers can also build very convincing copies.

The golden rule:

> Do not use the link, phone number, or sender address from the message. Open the official app or website yourself, then check there.

### 5. Tips for social media accounts

- Unique password + 2FA or passkey.
- Check **active sessions** and log out unknown devices.
- Revoke access for apps you no longer use.
- Update your recovery email and phone number.
- Adjust privacy: who can see posts, tags, and messages.
- Do not post your home address, real-time location, or full birth date.
- Be wary of friend requests from fake accounts copying your friends.
- Report impersonation accounts; do not just block them.
- Never share an OTP, even with someone claiming to be official support.

### 6. If an account has been taken over

1. Log in from a clean device (not from a link in a message).
2. Change the password.
3. Revoke all active sessions.
4. Enable 2FA/passkey.
5. Check recovery email and phone: did the attacker change them?
6. Check auto-forward rules or connected apps.
7. Report it to the platform.
8. Tell friends and family: a phishing message may come from your account.
9. If money or threats are involved, involve a trusted adult and the authorities.

![Five-step flow if an account is taken over: log in from a clean device, change password, revoke sessions, enable 2FA, check recovery and report](/images/artikel/keamanan-siber-siswa-password-phishing-2fa/alur-kompromi.svg)

## Safe phishing simulation

A simulation is useful but must be safe. Rules:

- Use pretend domains such as `contoh-sekolah.invalid` (the `.invalid` TLD cannot host a real site).
- Never build a fake login page.
- Never ask for or store real passwords/OTPs.
- Tell students after the simulation (debrief).
- Never shame anyone who "took the bait".

### Simulation 1: scholarship email

```text
SIMULATION - not a real message
From: scholarship@contoh-sekolah.invalid
Subject: Congratulations! You won a scholarship (10-minute verification)

Hello student,
Congratulations! You were selected for a scholarship. To claim the funds,
enter your student ID, school account password, and OTP at:
contoh-sekolah.invalid/verify

If not confirmed within 10 minutes, the quota goes to someone else.
```

Red flags: odd sender domain, generic greeting, urgency, asking for password and OTP, a link inside the message, a promised prize.

### Simulation 2: WhatsApp

```text
SIMULATION - not a real message
"Hey, this is the official team. Your account will be blocked due to a report.
Reply with the 6-digit code that just arrived on your phone to verify.
Do not tell anyone, including admins."
```

Red flags: pretending to be official support in a private chat, asking for OTP, threatening a block, telling you to keep it secret.

### Simulation 3: marketplace

```text
SIMULATION - not a real message
"Order payment failed. You are entitled to a Rp150,000 refund.
Enter your card number and PIN at: contoh-toko.invalid/refund"
```

Red flags: a refund you never asked for, a link, asking for card data/PIN, urgency.

<details>
<summary>Discussion key</summary>

For each message:

1. Who is the real sender? Check the address/domain, not the display name.
2. What is being requested? Password, OTP, card, or personal data = stop.
3. Why is it urgent? Urgency is a scam tool.
4. Does the link match an official domain? Do not click it.
5. How can you verify? Open the official app/site yourself, or contact support through an official channel.

Lesson: what makes phishing succeed is usually not technology but emotion (fear, wanting a prize, panic).

</details>

## Practical checklist

- [ ] Unique passwords for email, school, and social media.
- [ ] A password manager is used (or at least a secure store of unique passwords).
- [ ] 2FA is on for primary email and school.
- [ ] Passkey/authenticator is preferred over SMS when available.
- [ ] Recovery codes are stored offline.
- [ ] Recovery email and phone number are correct.
- [ ] Active social media sessions have been checked.
- [ ] Connected apps have been cleaned up.
- [ ] No OTP has ever been shared.
- [ ] You know what to do if an account is taken over.

[Download the checklist + phishing simulation (Markdown)](/files/keamanan-siber/checklist-keamanan-siber-en.md)

## Common misconceptions

| Misconception | Reality |
|---|---|
| "Strong password = many symbols" | Length and uniqueness matter more |
| "2FA cannot be bypassed" | An OTP can still be phished if you hand it over |
| "HTTPS means the site is genuine" | HTTPS only means encrypted; the domain still matters |
| "SMS 2FA is the most secure" | It is weaker than a passkey/authenticator |
| "If I don't click, I am safe" | Attachments and replies can also be dangerous |
| "One strong password everywhere is safe" | One breach opens everything |
| "Phishing is easy to spot from bad grammar" | AI makes messages increasingly polished and convincing |

## Learning videos

[How to Avoid Phishing! (We Can Secure Our World)](https://www.youtube.com/watch?v=sg0kQYvTlnc)

*Video: CISA via YouTube, 1:00. Accessed 2026-12-23.*

[Why You Should Turn On Two Factor Authentication](https://www.youtube.com/watch?v=hGRii5f_uSc)

*Video: Tom Scott via YouTube, 8:12. Accessed 2026-12-23.*

## Short practice

1. Open the security settings of your primary email. Is 2FA on? Which method?
2. Create one random 4-word passphrase. Do not store it where others can easily read it.
3. Check active sessions in one social media account. Log out one device you do not recognize.
4. Ask a friend to review the three phishing simulations above: what signs did they find?
5. Write a family plan: who do you contact if a parent's account or yours is taken over?
6. Open `contoh-sekolah.invalid` in a browser (safe, no site exists). What happens?

## Summary

- 2FA uses two different factors: know, have, or are.
- Long, unique passwords managed by a password manager beat one "complex" password reused everywhere.
- Prioritize 2FA on primary email and school accounts.
- Phishing lures emotions and data; do not use links from messages.
- Verify through an app or official site that you open yourself.
- Social media: unique password, 2FA, check active sessions, and protect personal data.
- If an account is taken over: change the password from a clean device, revoke sessions, enable 2FA, check recovery, report.

## References

- CISA. *Secure Our World*. https://www.cisa.gov/secure-our-world (accessed 2026-12-23).
- Federal Trade Commission. *How To Recognize and Avoid Phishing Scams*. https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams (accessed 2026-12-23).
- NIST. *SP 800-63B: Digital Identity Guidelines - Authentication and Authenticator Management*. https://pages.nist.gov/800-63-4/sp800-63b.html (accessed 2026-12-23).
- Cloudflare. *What is phishing?* https://www.cloudflare.com/learning/access-management/phishing-attack/ (accessed 2026-12-23).

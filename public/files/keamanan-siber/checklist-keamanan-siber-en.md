# Cybersecurity Checklist + Phishing Simulation

From the article "Cybersecurity for Students: Passwords, Phishing, and 2FA".

## A. Account checklist

- [ ] Unique passwords for email, school, and social media.
- [ ] A password manager is used (or a secure password store).
- [ ] 2FA is on for primary email and school accounts.
- [ ] Passkey/authenticator is preferred over SMS when available.
- [ ] Recovery codes are stored offline.
- [ ] Recovery email and phone number are correct.
- [ ] Active social media sessions have been checked.
- [ ] Connected apps have been cleaned up.
- [ ] No OTP has ever been shared.
- [ ] You know what to do if an account is taken over.

## B. Phishing simulation (safe)

Rules: use `.invalid` domains, never build a fake login page, never ask for real passwords/OTPs, and debrief without shaming anyone.

### Simulation 1 - Scholarship email

```text
From: scholarship@contoh-sekolah.invalid
Subject: Congratulations! You won a scholarship (10-minute verification)

Hello student,
Congratulations! You were selected for a scholarship. To claim the funds,
enter your student ID, school account password, and OTP at:
contoh-sekolah.invalid/verify

If not confirmed within 10 minutes, the quota goes to someone else.
```

### Simulation 2 - WhatsApp

```text
"Hey, this is the official team. Your account will be blocked due to a report.
Reply with the 6-digit code that just arrived on your phone to verify.
Do not tell anyone, including admins."
```

### Simulation 3 - Marketplace

```text
"Order payment failed. You are entitled to a Rp150,000 refund.
Enter your card number and PIN at: contoh-toko.invalid/refund"
```

### Discussion key

1. Who is the real sender? Check the domain, not the display name.
2. What is requested? Password, OTP, card, or personal data = stop.
3. Why is it urgent? Urgency is a scam tool.
4. Is the link an official domain? Do not click it.
5. How can you verify? Open the official app/site yourself.

## C. If an account is taken over

1. Log in from a clean device.
2. Change the password.
3. Revoke all active sessions.
4. Enable 2FA/passkey.
5. Check recovery email and phone.
6. Check auto-forward rules and connected apps.
7. Report to the platform.
8. Tell friends and family.
9. Involve an adult if money or threats are involved.

## D. Not enough

- Relying on SMS OTP alone.
- Reusing one password across accounts.
- Sharing an OTP with anyone.
- Clicking links in urgent messages.

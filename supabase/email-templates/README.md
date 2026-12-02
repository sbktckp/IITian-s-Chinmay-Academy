# Auth email templates

Branded versions of the emails Supabase sends to students. Colours match the site
(ink `#12142e`, flame `#c94306`, paper `#f4efe6`). Layout is tables with inline styles
so it renders in Gmail, Outlook and phone mail apps.

| File | Supabase template | Subject line |
| --- | --- | --- |
| `confirm-signup.html` | Authentication → Email Templates → Confirm sign up | Confirm your email for IITian's Chinmay Academy |
| `change-email.html` | Authentication → Email Templates → Change email address | Confirm your new email address |

To apply: open each template in the Supabase dashboard, paste the subject and replace the
body with the HTML. Keep the `{{ ... }}` placeholders exactly as they are.

Not included on purpose: the app has no password reset or magic link screens yet, so those
templates would lead nowhere. Add them when those screens exist.

Before launch, set up custom SMTP (Authentication → Emails → SMTP Settings). Supabase's
built-in sender is meant for testing, allows only a few emails an hour, and sends from a
Supabase address, so students may not receive confirmations.

The logo comes from `https://iitianschinmayacademy.in/media/brand/logo.png`; keep that file
in place.

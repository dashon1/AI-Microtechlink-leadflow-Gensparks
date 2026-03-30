
# Email Setup Guide - Get Real Emails Delivered

## Quick Setup with Resend (Recommended - 5 minutes)

### Step 1: Create Resend Account
1. Go to https://resend.com/signup
2. Sign up for a free account (100 emails/day free)
3. Verify your email address

### Step 2: Get Your API Key
1. Log in to Resend dashboard
2. Go to "API Keys" section
3. Click "Create API Key"
4. Copy the key (starts with `re_...`)

### Step 3: Configure Your App
Add these two lines to your `.env` file:

```
RESEND_API_KEY=re_your_api_key_here
FROM_EMAIL=noreply@yourdomain.com
```

### Step 4: Verify Domain (Optional but Recommended)
1. In Resend dashboard, go to "Domains"
2. Add your domain
3. Add the DNS records they provide
4. Once verified, update `FROM_EMAIL` to use your domain

### Step 5: Test It!
Submit a test lead through your form, and you'll receive the AI-generated report in your actual inbox within 3-5 minutes!

---

## Alternative: View Console Mode Emails

If you want to see the emails in console mode (for testing), you need to:

1. **Start the dev server in your terminal:**
   ```bash
   cd /home/ubuntu/ai_microtechlink_lead_magnet/nextjs_space
   yarn dev
   ```

2. **Submit a lead through the form**

3. **Watch the terminal** - after 3-5 minutes, you'll see output like:
   ```
   ================================================================================
   📧 EMAIL (Console Mode - Configure RESEND_API_KEY to send real emails)
   ================================================================================
   TO: user@example.com
   FROM: noreply@aimicrotechlink.com
   SUBJECT: Your AI Implementation Roadmap is Ready
   ================================================================================
   [HTML email content with the full report]
   ================================================================================
   ```

---

## Current Configuration

Your app is currently configured with:
- ✅ Database connection (working)
- ✅ AI API key (working)  
- ⚠️ Email: Console mode (needs RESEND_API_KEY for real emails)

**Where to add environment variables:**
File: `/home/ubuntu/ai_microtechlink_lead_magnet/nextjs_space/.env`

---

## Testing Checklist

- [ ] Resend account created
- [ ] API key added to `.env`
- [ ] FROM_EMAIL configured
- [ ] Test lead submitted
- [ ] Email received in inbox
- [ ] (Optional) Custom domain verified in Resend

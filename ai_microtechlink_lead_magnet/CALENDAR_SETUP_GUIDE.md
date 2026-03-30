
# 📅 Cal.com Scheduling Setup Guide

## Why Cal.com?

Cal.com is the **perfect free scheduling solution** for your lead magnet because it offers:

✅ **Unlimited bookings** - No limits on your free plan  
✅ **Calendar sync** - Connects with Google Calendar, Outlook, Apple Calendar  
✅ **Custom branding** - Make it look professional with your brand colors  
✅ **No double-booking** - Automatically checks your calendar availability  
✅ **Email notifications** - Both you and clients get booking confirmations  
✅ **Timezone support** - Automatically handles different timezones  
✅ **Buffer times** - Add padding between meetings  
✅ **Booking limits** - Control how many appointments per day  

---

## 🚀 Step 1: Create Your Cal.com Account

1. Go to **[https://cal.com/signup](https://cal.com/signup)**
2. Sign up with your email or use Google/GitHub sign-in
3. Choose a **username** (this will be part of your booking URL)
   - Example: `yourname` → Your link will be `cal.com/yourname`
   - Keep it professional and easy to remember
4. Complete the onboarding wizard

---

## ⚙️ Step 2: Configure Your Event Type

### Create a Consultation Event

1. Click **"Event Types"** in the left sidebar
2. Click **"New Event Type"**
3. Configure your consultation event:

**Basic Settings:**
- **Event Name**: "Free AI Consultation" or "Discovery Call"
- **URL Slug**: `consultation` (makes your link: `cal.com/yourname/consultation`)
- **Duration**: 30 minutes (or your preferred length)
- **Description**: Add details about what you'll cover

**Availability Settings:**
- Set your working hours
- Add buffer times (e.g., 15 min before/after meetings)
- Set maximum bookings per day
- Configure minimum notice time (e.g., 2 hours)

**Location:**
- Choose: Zoom, Google Meet, Phone Call, or Custom Link
- Cal.com integrates with Zoom and Google Meet for automatic meeting links

**Questions to Ask:**
- Name (required)
- Email (required)
- Phone (optional)
- Company/Organization (optional)
- Custom question: "What are you hoping to accomplish?"

---

## 🔗 Step 3: Connect Your Calendar

### Google Calendar Integration (Recommended)

1. Go to **Settings** → **Calendars**
2. Click **"Connect a Calendar"**
3. Select **Google Calendar**
4. Authorize Cal.com to access your calendar
5. Choose which calendars to check for conflicts

### Other Calendar Options

- **Outlook Calendar**: Same process as Google
- **Apple Calendar**: Via CalDAV
- **Other**: Manual sync or import/export

---

## 🎨 Step 4: Customize Your Booking Page

### Branding

1. Go to **Settings** → **Profile**
2. Upload your logo or profile picture
3. Add a bio/description
4. Set your brand color (use #7ec8ff to match your lead magnet!)

### Theme

1. Choose light or dark theme
2. Customize the booking page appearance
3. Add custom CSS if needed (Pro feature)

---

## 📧 Step 5: Configure Notifications

### Email Notifications

1. Go to **Settings** → **Workflows** or **Notifications**
2. Configure email reminders:
   - Confirmation email (sent immediately)
   - Reminder email (24 hours before)
   - Reminder email (1 hour before)
3. Customize email templates with your branding

### Calendar Invites

- Calendar invites are automatically sent to both parties
- Includes meeting link (Zoom, Google Meet, etc.)
- Can be added to Google Calendar, Outlook, Apple Calendar

---

## 🔌 Step 6: Get Your Booking Link

### Your Cal.com URL

After setup, your booking link will be:
```
https://cal.com/your-username/consultation
```

**Example:**
- Username: `microtechlink`
- Event: `consultation`
- **Final URL**: `https://cal.com/microtechlink/consultation`

---

## ⚡ Step 7: Add Your Link to the Lead Magnet

### Update Environment Variable

1. Open your `.env` file in the project
2. Find the line: `NEXT_PUBLIC_BOOKING_URL=https://cal.com/your-username/consultation`
3. Replace with your actual Cal.com link:
   ```
   NEXT_PUBLIC_BOOKING_URL=https://cal.com/microtechlink/consultation
   ```
4. Save the file

### Rebuild and Deploy

After updating the `.env` file:
1. The app will automatically use your new booking link
2. Click **"Deploy"** to push changes live
3. Test the booking flow on your thank-you page

---

## 🎯 Alternative Option: Embed Cal.com Widget

Want the booking calendar directly on your thank-you page? You can embed it!

### Get Embed Code

1. In Cal.com, go to your event type
2. Click **"Embed"** button
3. Copy the embed code

### Add to Your Confirmation Page

I can help you add the embedded calendar widget if you prefer this over a link. Just let me know!

---

## ✅ Testing Checklist

Before going live, test your booking flow:

- [ ] Book a test appointment from your lead magnet
- [ ] Verify email confirmation arrives
- [ ] Check that calendar event is created
- [ ] Confirm meeting link works (Zoom/Google Meet)
- [ ] Test reminder emails (wait for scheduled time or manually trigger)
- [ ] Try canceling/rescheduling from client perspective

---

## 💡 Pro Tips

### 1. **Set Working Hours**
- Don't let clients book outside your availability
- Cal.com respects your calendar's busy times

### 2. **Add Buffer Times**
- 10-15 minutes between meetings for notes/breaks
- Prevents back-to-back exhaustion

### 3. **Booking Limits**
- Limit consultations per day (e.g., 3-4 max)
- Prevents overwhelming your schedule

### 4. **Custom Questions**
- Ask "What's your biggest AI challenge?"
- Helps you prepare for the call
- Shows you're professional and prepared

### 5. **Follow-up Workflow**
- Send a reminder email 24 hours before with prep instructions
- Include what to have ready (current processes, pain points, etc.)

### 6. **No-Show Prevention**
- Require email confirmation
- Send multiple reminders
- Consider requiring a brief questionnaire

---

## 🆓 Cal.com Free Plan Features

Everything you need is included free:

- ✅ Unlimited event types
- ✅ Unlimited bookings
- ✅ Calendar integrations (Google, Outlook, Apple)
- ✅ Zoom & Google Meet integrations
- ✅ Email notifications & reminders
- ✅ Timezone detection
- ✅ Custom questions
- ✅ Buffer times
- ✅ Booking limits
- ✅ Team scheduling (for multiple people)

### Paid Features (Optional)

If you need more advanced features later:
- Custom branding (remove Cal.com logo)
- Workflows (advanced automation)
- SMS reminders
- Analytics & insights
- Priority support

---

## 🔄 Next Steps

1. **Create your Cal.com account** at [cal.com/signup](https://cal.com/signup)
2. **Set up your consultation event** (30-min recommended)
3. **Connect your Google Calendar**
4. **Copy your booking link**
5. **Update the .env file** with your link
6. **Deploy your lead magnet**
7. **Test the booking flow**

---

## 🆘 Need Help?

- **Cal.com Documentation**: [docs.cal.com](https://cal.com/docs)
- **Cal.com Community**: [github.com/calcom/cal.com/discussions](https://github.com/calcom/cal.com/discussions)
- **Video Tutorial**: Search YouTube for "Cal.com setup tutorial"

---

## 📝 Current Configuration

Your lead magnet is set up to use:
- **Environment Variable**: `NEXT_PUBLIC_BOOKING_URL`
- **Default Placeholder**: `https://cal.com/your-username/consultation`
- **Location**: Thank you page after form submission

**Simply update the `.env` file with your real Cal.com link and deploy!**

---

## 🎉 You're All Set!

Once configured, your leads will:
1. Fill out the form on your landing page
2. Receive their AI Implementation Roadmap via email
3. See the "Book a Call" section on the thank-you page
4. Click to schedule directly on Cal.com
5. Pick a time that works for both of you
6. Get automatic confirmations and reminders

**No more back-and-forth emails to schedule meetings!** 🚀

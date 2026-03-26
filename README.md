# ✅ Teachable Lecture Auto Completion Script

This script automates the process of **marking a specific lecture as completed** for all students enrolled in a Teachable course using the Teachable API.

---

## 📌 Features

- 🔍 Fetches all enrolled students using pagination
- ✅ Marks a lecture as complete for each user
- ⏱️ Adds delay between requests to avoid server rate limits
- 🧾 Logs status messages (success, already complete, errors, etc.)
- 🛡 Handles API errors and unexpected responses gracefully

---

## 📁 File Structure

```
mark-complete.js      // Main automation script
README.md             // Documentation
```

---

## ⚙️ Requirements

- Node.js v14+
- Internet access
- Teachable API key

Install dependencies:

```bash
npm install node-fetch
```

---

## 📝 Usage

### 1. Update Constants

Open `mark-complete.js` and **replace** the placeholders:

```js
const API_KEY = 'your_teachable_api_key';
const COURSE_ID = 'your_course_id';
const LECTURE_ID = 'your_lecture_id';
```

---

### 2. Run the Script

Use the following command:

```bash
node mark-complete.js
```

---

## 💡 Output Example

```
📦 Total enrolled students found: 37
✅ Marked complete for user 117418851 – ✅ Success: Lecture marked complete by script.
⚠️ Already marked complete for user 117418855 – Lecture already marked complete
❌ Failed for user 117418860 – Status: 403 – Sorry, this lecture has unmet course compliance requirements.
```

---

## 📘 API Reference

### 🔹 Fetch Enrollments
`GET /v1/courses/{course_id}/enrollments?page=1&per_page=25`

### 🔹 Mark Lecture Complete
`POST /v1/courses/{course_id}/lectures/{lecture_id}/mark_complete`

**Body:**
```json
{
  "user_id": 123456789
}
```

---

## 🛑 Notes

- Ensure that the API key is authorized for both **enrollments** and **lecture completions**.
- If you receive a message like `"Sorry, this lecture has unmet course compliance requirements."`, it means the user hasn't fulfilled preconditions.

---

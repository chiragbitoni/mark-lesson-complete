import 'dotenv/config';
import fetch from 'node-fetch';

// ✅ ENV VARIABLES
const API_KEY = process.env.TEACHABLE_API_KEY;
const BASE_URL = process.env.TEACHABLE_BASE_URL;
const COURSE_ID = process.env.COURSE_ID;
const LECTURE_ID = process.env.LECTURE_ID;
const DELAY_MS = Number(process.env.REQUEST_DELAY_MS || 300);

// ✅ HEADERS
function getHeaders() {
  return {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'apiKey': API_KEY
  };
}

// ---------- FETCH ENROLLMENTS ----------
async function fetchAllEnrolledStudents(courseId) {
  let allStudents = [];
  let page = 1;
  const perPage = 25;

  while (true) {
    const url = `${BASE_URL}/courses/${courseId}/enrollments?page=${page}&per_page=${perPage}`;

    const res = await fetch(url, {
      method: 'GET',
      headers: getHeaders()
    });

    const data = await res.json();

    if (!Array.isArray(data.enrollments)) {
      console.error("❌ Unexpected response:", data);
      break;
    }

    allStudents.push(...data.enrollments);

    if (data.enrollments.length < perPage) break;
    page++;
  }

  console.log(`📦 Total students: ${allStudents.length}`);
  return allStudents;
}

// ---------- MARK COMPLETE ----------
async function markLectureComplete(courseId, lectureId, userId) {
  const url = `${BASE_URL}/courses/${courseId}/lectures/${lectureId}/mark_complete`;

  const res = await fetch(url, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ user_id: userId })
  });

  if (res.status === 204) {
    return { status: 204, message: 'Success' };
  }

  try {
    const data = await res.json();
    return { status: res.status, message: data.message || 'No message' };
  } catch {
    return { status: res.status, message: 'Parse error' };
  }
}

// ---------- DELAY ----------
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ---------- MAIN ----------
async function main() {
  if (!API_KEY || !COURSE_ID || !LECTURE_ID || !BASE_URL) {
    throw new Error("❌ Missing required ENV variables");
  }

  const students = await fetchAllEnrolledStudents(COURSE_ID);

  for (const student of students) {
    const userId = student.user_id;

    const result = await markLectureComplete(
      COURSE_ID,
      LECTURE_ID,
      userId
    );

    if (result.status === 204) {
      console.log(`✅ ${userId} → Completed`);
    } else if (result.status === 409) {
      console.log(`⚠️ ${userId} → Already completed`);
    } else {
      console.log(`❌ ${userId} → ${result.status} → ${result.message}`);
    }

    await wait(DELAY_MS);
  }
}

main().catch(err => {
  console.error("🔥 Script failed:", err.message);
  process.exit(1);
});
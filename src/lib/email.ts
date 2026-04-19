import type { Results, QuizSubmission } from '@/lib/types';

export async function sendEmailReport(submission: QuizSubmission, results: Results) {
  // Intentionally left blank.
  // To implement email sending, `nodemailer` package is required.
  // After installing, you can use it here to create a transporter with Gmail SMTP
  // and send an HTML email containing the user's results.
  return;
}

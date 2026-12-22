import { handleSubmissionPost } from '@/lib/submissions';

export async function POST(request: Request) {
  return handleSubmissionPost(request, {
    strapiCollection: 'contact-submissions',
    subjectPrefix: 'New Inquiry from',
    introLabel: 'inquiry',
    requireMessage: true,
    requireEnquiryType: true,
  });
}

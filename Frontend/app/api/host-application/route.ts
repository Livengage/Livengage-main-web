import { handleSubmissionPost } from '@/lib/submissions';

export async function POST(request: Request) {
  return handleSubmissionPost(request, {
    strapiCollection: 'host-submissions',
    subjectPrefix: 'New Host Application',
    introLabel: 'Host Application',
  });
}

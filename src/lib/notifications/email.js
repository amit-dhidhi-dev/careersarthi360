import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({ to, subject, html }) {
    try {
        const data = await resend.emails.send({
            from: 'CareerSarthi360 <notifications@careersarthi360.com>',
            to,
            subject,
            html,
        });
        return { success: true, data };
    } catch (error) {
        console.error('Email send error:', error);
        return { success: false, error };
    }
}

export async function sendJobAlert(user, job) {
    const subject = `New Job Match: ${job.title}`;
    const html = `
    <div style="font-family: sans-serif; padding: 20px; color: #333;">
      <h2 style="color: #1A237E;">Hello ${user.name},</h2>
      <p>We found a new job that matches your profile!</p>
      <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; border-left: 4px solid #1A237E;">
        <h3 style="margin-top: 0;">${job.title}</h3>
        <p><strong>Entity:</strong> ${job.department || job.companyName}</p>
        <p><strong>Location:</strong> ${job.state || job.city || 'All India'}</p>
      </div>
      <p style="margin-top: 20px;">
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/jobs/${job.slug}" 
           style="background: #1A237E; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
           View Details & Apply
        </a>
      </p>
      <hr style="margin-top: 30px; border: 0; border-top: 1px solid #eee;">
      <p style="font-size: 12px; color: #999;">You received this because you opted in for job alerts on CareerSarthi360.</p>
    </div>
  `;
    return sendEmail({ to: user.email, subject, html });
}

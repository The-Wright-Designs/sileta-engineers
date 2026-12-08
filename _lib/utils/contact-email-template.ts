interface EmailTemplateData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export function contactEmailTemplate(data: EmailTemplateData): string {
  const name = escapeHtml(data.name);
  const email = escapeHtml(data.email);
  const phone = escapeHtml(data.phone);
  const message = escapeHtml(data.message);

  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>New Contact Form Submission</title>
      </head>
      <body style="font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 20px;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          <tr>
            <td style="background-color: #359494; padding: 24px 32px;">
              <h1 style="color: #ffffff; margin: 0; font-size: 20px;">New Contact Form Submission</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 32px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding-bottom: 16px;">
                    <strong style="display: block; font-size: 12px; text-transform: uppercase; color: #666; margin-bottom: 4px;">Name</strong>
                    <span style="font-size: 16px; color: #111;">${name}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom: 16px;">
                    <strong style="display: block; font-size: 12px; text-transform: uppercase; color: #666; margin-bottom: 4px;">Email</strong>
                    <span style="font-size: 16px; color: #111;">${email}</span>
                  </td>
                </tr>
                ${phone ? `
                <tr>
                  <td style="padding-bottom: 16px;">
                    <strong style="display: block; font-size: 12px; text-transform: uppercase; color: #666; margin-bottom: 4px;">Phone</strong>
                    <span style="font-size: 16px; color: #111;">${phone}</span>
                  </td>
                </tr>` : ""}
                <tr>
                  <td style="padding-bottom: 16px;">
                    <strong style="display: block; font-size: 12px; text-transform: uppercase; color: #666; margin-bottom: 8px;">Message</strong>
                    <div style="background: #f9f9f9; border-left: 4px solid #359494; padding: 16px; font-size: 15px; color: #333; white-space: pre-wrap;">${message}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background: #f4f4f4; padding: 16px 32px; text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #999;">Sent from your website contact form</p>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}

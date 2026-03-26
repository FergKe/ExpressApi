import nodemailer from "nodemailer";

export async function makeTestTransporter() {
    const testAccount = await nodemailer.createTestAccount(); // ethereal creds
    const transporter = nodemailer.createTransport({
        host: testAccount.smtp.host,
        port: testAccount.smtp.port,
        secure: testAccount.smtp.secure,
        auth: {
            user: testAccount.user,
            pass: testAccount.pass,
        },
    });

    return transporter;
}

export async function sendVerificationEmail( to, emailToken ) {
    const transporter = await makeTestTransporter();
    const verifyUrl = `http://localhost:3002/profile/verify?token=${emailToken}`;
    const info = await transporter.sendMail({
        from: '"My App" <no-reply@myapp.test>',
        to,
        subject: "Verify your email",
        text: `Verify your email: ${verifyUrl}`,
        html: `<p>Verify your email:</p><p><a href="${verifyUrl}">${verifyUrl}</a></p>`,
    });

    console.log("Preview URL:", nodemailer.getTestMessageUrl(info));
}

import readline from 'readline';
import { google } from 'googleapis';

const OAuth2 = google.auth.OAuth2;

// You'll paste your credentials here
const CLIENT_ID = '1040927878574-smansh9hko95e2ahigb2afvtsm28ij9b.apps.googleusercontent.com';
const CLIENT_SECRET = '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           ';
const REDIRECT_URI = 'urn:ietf:wg:oauth:2.0:oob'; // For desktop apps

const oauth2Client = new OAuth2(
    CLIENT_ID,
    CLIENT_SECRET,
    REDIRECT_URI
);

// Generate the URL for user authorization
const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: ['https://mail.google.com/']
});

console.log('\n🔐 Gmail OAuth2 Token Generator\n');
console.log('Step 1: Open this URL in your browser:\n');
console.log(authUrl);
console.log('\n');
console.log('Step 2: Authorize the app and copy the authorization code');
console.log('Step 3: Paste the code below:\n');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter the authorization code: ', async (code) => {
    try {
        const { tokens } = await oauth2Client.getToken(code);

        console.log('\n✅ Success! Here are your tokens:\n');
        console.log('GOOGLE_REFRESH_TOKEN=' + tokens.refresh_token);
        console.log('\nAdd this to your .env file along with:');
        console.log('GOOGLE_CLIENT_ID=' + CLIENT_ID);
        console.log('GOOGLE_CLIENT_SECRET=' + CLIENT_SECRET);
        console.log('GMAIL_USER=your-email@gmail.com');

    } catch (error) {
        console.error('❌ Error getting tokens:', error.message);
    }

    rl.close();
});

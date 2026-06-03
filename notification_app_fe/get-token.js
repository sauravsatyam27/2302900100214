import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const credentials = {
  email: "ss.sauravsatyam27@gmail.com",
  name: "saurav satyam",
  rollNo: "2302900100214",
  accessCode: "sdWWgc",
  clientID: "bf8a13ba-22a6-43b2-b9dd-e0222da2bbd6",
  clientSecret: "seWDEgpkrNZMbpMu"
};

const payload = JSON.stringify(credentials);

const options = {
  hostname: '4.224.186.213',
  port: 80,
  path: '/evaluation-service/auth',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(payload)
  }
};

const req = http.request(options, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const parsed = JSON.parse(data);
      if (parsed.access_token) {
        const token = parsed.access_token;
        const envPath = path.join(__dirname, '.env');
        let envContent = '';
        if (fs.existsSync(envPath)) {
          envContent = fs.readFileSync(envPath, 'utf8');
        }
        
        envContent = envContent.replace(
          /VITE_NOTIFICATION_API_TOKEN=.*/g,
          `VITE_NOTIFICATION_API_TOKEN=${token}`
        );
        envContent = envContent.replace(
          /VITE_LOG_API_TOKEN=.*/g,
          `VITE_LOG_API_TOKEN=${token}`
        );
        
        if (!envContent.includes('VITE_NOTIFICATION_API_TOKEN')) {
          envContent += `\nVITE_NOTIFICATION_API_TOKEN=${token}`;
        }
        if (!envContent.includes('VITE_LOG_API_TOKEN')) {
          envContent += `\nVITE_LOG_API_TOKEN=${token}`;
        }
        
        fs.writeFileSync(envPath, envContent, 'utf8');
        console.log('Successfully updated .env file with a fresh token!');
      } else {
        console.error('Failed to retrieve token. Response:', data);
      }
    } catch (e) {
      console.error('Error parsing token response:', e);
    }
  });
});

req.on('error', err => console.error('Error:', err.message));
req.write(payload);
req.end();

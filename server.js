const express = require('express');
const cron = require('node-cron');
const axios = require('axios');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const RENDER_URL = process.env.RENDER_EXTERNAL_URL || `http://localhost:${PORT}`;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage()
  });
});

// Status endpoint
app.get('/status', (req, res) => {
  res.status(200).json({
    service: 'OpenClaw AI Assistant',
    status: 'running',
    version: '1.0.0',
    platform: 'Render',
    keepAlive: true,
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>OpenClaw AI Assistant</title>
        <style>
            body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; }
            .status { background: #e8f5e8; padding: 15px; border-radius: 5px; margin: 20px 0; }
            .info { background: #e8f4fd; padding: 15px; border-radius: 5px; margin: 20px 0; }
            .warning { background: #fff3cd; padding: 15px; border-radius: 5px; margin: 20px 0; }
        </style>
    </head>
    <body>
        <h1>🦞 OpenClaw AI Assistant</h1>
        <div class="status">
            <h3>✅ Service Status: Running</h3>
            <p>Your OpenClaw instance is active and ready!</p>
            <p><strong>Uptime:</strong> ${Math.floor(process.uptime())} seconds</p>
            <p><strong>Memory Usage:</strong> ${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)} MB</p>
        </div>
        
        <div class="info">
            <h3>📱 Supported Integrations</h3>
            <ul>
                <li>WhatsApp ✅</li>
                <li>Telegram ✅</li>
                <li>Gmail ✅</li>
                <li>Google Calendar ✅</li>
                <li>Chrome Browser ✅</li>
                <li>Claude, ChatGPT, Gemini ✅</li>
            </ul>
        </div>
        
        <div class="warning">
            <h3>⚙️ Setup Required</h3>
            <p>To complete setup, you'll need to configure your AI model keys and messaging platform credentials.</p>
            <p>Check the logs for setup instructions or visit the <a href="/health">health endpoint</a>.</p>
        </div>
        
        <div class="info">
            <h3>🔗 Endpoints</h3>
            <ul>
                <li><a href="/health">/health</a> - Health check</li>
                <li><a href="/status">/status</a> - Service status</li>
                <li><a href="/setup">/setup</a> - Setup guide</li>
            </ul>
        </div>
    </body>
    </html>
  `);
});

// Setup guide endpoint
app.get('/setup', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>OpenClaw Setup Guide</title>
        <style>
            body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; }
            .step { background: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #007bff; }
            code { background: #f1f1f1; padding: 2px 5px; border-radius: 3px; }
            pre { background: #f8f9fa; padding: 15px; border-radius: 5px; overflow-x: auto; }
        </style>
    </head>
    <body>
        <h1>🚀 OpenClaw Setup Guide</h1>
        
        <div class="step">
            <h3>Step 1: Environment Variables</h3>
            <p>Set these in your Render dashboard under Environment Variables:</p>
            <pre>
# AI Model Configuration (choose one or more)
ANTHROPIC_API_KEY=your_claude_api_key
OPENAI_API_KEY=your_openai_api_key  
GOOGLE_API_KEY=your_gemini_api_key

# Messaging Platforms
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
WHATSAPP_SESSION_ID=your_whatsapp_session

# Gmail Integration
GMAIL_CLIENT_ID=your_gmail_client_id
GMAIL_CLIENT_SECRET=your_gmail_client_secret

# Keep-alive URL (set this to your Render app URL)
RENDER_EXTERNAL_URL=https://your-app-name.onrender.com
            </pre>
        </div>
        
        <div class="step">
            <h3>Step 2: Get API Keys</h3>
            <ul>
                <li><strong>Claude:</strong> <a href="https://console.anthropic.com" target="_blank">console.anthropic.com</a></li>
                <li><strong>OpenAI:</strong> <a href="https://platform.openai.com/api-keys" target="_blank">platform.openai.com/api-keys</a></li>
                <li><strong>Gemini:</strong> <a href="https://makersuite.google.com/app/apikey" target="_blank">makersuite.google.com/app/apikey</a></li>
                <li><strong>Telegram:</strong> Message @BotFather on Telegram</li>
            </ul>
        </div>
        
        <div class="step">
            <h3>Step 3: Configure Messaging</h3>
            <p>After setting environment variables, your OpenClaw will be ready to connect to:</p>
            <ul>
                <li>Telegram (via bot token)</li>
                <li>WhatsApp (via QR code scan)</li>
                <li>Gmail (via OAuth)</li>
                <li>Calendar (via Google API)</li>
            </ul>
        </div>
        
        <div class="step">
            <h3>Step 4: Test Your Setup</h3>
            <p>Once configured, test by:</p>
            <ol>
                <li>Sending a message to your Telegram bot</li>
                <li>Checking the <a href="/health">health endpoint</a></li>
                <li>Monitoring the Render logs</li>
            </ol>
        </div>
        
        <p><a href="/">← Back to Dashboard</a></p>
    </body>
    </html>
  `);
});

// Keep-alive functionality
let keepAliveInterval;

function startKeepAlive() {
  console.log('🔄 Starting keep-alive system...');
  
  // Self-ping every 14 minutes to prevent Render spin-down
  keepAliveInterval = setInterval(async () => {
    try {
      const response = await axios.get(`${RENDER_URL}/health`, { timeout: 10000 });
      console.log(`✅ Keep-alive ping successful: ${response.status}`);
    } catch (error) {
      console.log(`❌ Keep-alive ping failed: ${error.message}`);
    }
  }, 14 * 60 * 1000); // 14 minutes

  // Also use node-cron as backup
  cron.schedule('*/14 * * * *', async () => {
    try {
      await axios.get(`${RENDER_URL}/health`, { timeout: 5000 });
      console.log('🔄 Cron keep-alive ping sent');
    } catch (error) {
      console.log('❌ Cron keep-alive failed:', error.message);
    }
  });
}

// OpenClaw process management
let openclawProcess = null;

function startOpenClaw() {
  console.log('🦞 Starting OpenClaw...');
  
  // Check if OpenClaw config exists
  const configPath = path.join(process.env.HOME || '/tmp', '.openclaw', 'openclaw.json');
  
  if (!fs.existsSync(configPath)) {
    console.log('⚠️  OpenClaw not configured yet. Please set up environment variables and restart.');
    return;
  }

  // Start OpenClaw gateway
  openclawProcess = spawn('openclaw', ['gateway'], {
    stdio: 'inherit',
    env: { ...process.env }
  });

  openclawProcess.on('error', (error) => {
    console.error('❌ OpenClaw process error:', error);
  });

  openclawProcess.on('exit', (code) => {
    console.log(`🦞 OpenClaw process exited with code ${code}`);
    if (code !== 0) {
      console.log('🔄 Restarting OpenClaw in 10 seconds...');
      setTimeout(startOpenClaw, 10000);
    }
  });
}

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('🛑 Received SIGTERM, shutting down gracefully...');
  if (keepAliveInterval) clearInterval(keepAliveInterval);
  if (openclawProcess) openclawProcess.kill();
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('🛑 Received SIGINT, shutting down gracefully...');
  if (keepAliveInterval) clearInterval(keepAliveInterval);
  if (openclawProcess) openclawProcess.kill();
  process.exit(0);
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Health check: ${RENDER_URL}/health`);
  console.log(`📊 Status: ${RENDER_URL}/status`);
  
  // Start keep-alive system
  startKeepAlive();
  
  // Start OpenClaw (with delay to ensure server is ready)
  setTimeout(startOpenClaw, 5000);
});
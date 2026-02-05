# 🦞 OpenClaw AI Assistant - Render Deployment

A complete deployment setup for OpenClaw AI Assistant on Render with keep-alive functionality and custom integrations.

## 🚀 Features

- **24/7 Operation**: Keep-alive system prevents Render free tier spin-down
- **Multi-Platform Support**: WhatsApp, Telegram, Gmail, Calendar, Chrome
- **Custom Integrations**: LinkedIn, Instagram, X, YouTube, and your website
- **AI Models**: Claude, ChatGPT, Gemini Pro support
- **Web Dashboard**: Built-in status and setup interface

## 📋 Prerequisites

1. **Render Account**: Sign up at [render.com](https://render.com)
2. **GitHub Repository**: Fork or clone this repository
3. **API Keys**: Get keys for your preferred AI models and services

## 🔧 Quick Deploy to Render

### Method 1: One-Click Deploy
1. Click the deploy button below:
   [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

### Method 2: Manual Deploy
1. **Connect Repository**:
   - Go to [Render Dashboard](https://dashboard.render.com)
   - Click "New" → "Web Service"
   - Connect your GitHub repository

2. **Configure Service**:
   - **Name**: `openclaw-ai-assistant`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm install -g openclaw`
   - **Start Command**: `npm start`
   - **Plan**: `Free`

3. **Set Environment Variables**:
   ```bash
   # Required: At least one AI model API key
   ANTHROPIC_API_KEY=your_claude_api_key
   OPENAI_API_KEY=your_openai_api_key
   GOOGLE_API_KEY=your_gemini_api_key
   
   # Messaging Platforms
   TELEGRAM_BOT_TOKEN=your_telegram_bot_token
   
   # Keep-alive (set after deployment)
   RENDER_EXTERNAL_URL=https://your-app-name.onrender.com
   ```

4. **Deploy**: Click "Create Web Service"

## 🔑 Getting API Keys

### AI Models
- **Claude (Anthropic)**: [console.anthropic.com](https://console.anthropic.com) - $20/month for Pro
- **OpenAI**: [platform.openai.com/api-keys](https://platform.openai.com/api-keys) - Pay per use
- **Gemini**: [makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey) - Free tier available

### Messaging Platforms
- **Telegram**: Message [@BotFather](https://t.me/botfather) on Telegram
- **WhatsApp**: Configured automatically via QR code
- **Gmail**: [Google Cloud Console](https://console.cloud.google.com) OAuth setup

### Custom Integrations
- **LinkedIn**: [LinkedIn Developer Portal](https://developer.linkedin.com)
- **Instagram**: [Meta for Developers](https://developers.facebook.com)
- **X (Twitter)**: [Twitter Developer Portal](https://developer.twitter.com)

## ⚙️ Configuration

### Environment Variables
Copy `.env.example` to `.env` and fill in your values:

```bash
# AI Models (choose at least one)
ANTHROPIC_API_KEY=sk-ant-...
OPENAI_API_KEY=sk-...
GOOGLE_API_KEY=AIza...

# Messaging
TELEGRAM_BOT_TOKEN=123456:ABC-DEF...

# Custom Website
CUSTOM_WEBSITE_URL=https://assistance-three.vercel.app
CUSTOM_WEBSITE_API_KEY=your_api_key

# Keep-alive
RENDER_EXTERNAL_URL=https://your-app.onrender.com
```

### OpenClaw Setup
After deployment, visit your app URL and follow the setup guide at `/setup`.

## 🔄 Keep-Alive System

The deployment includes multiple keep-alive mechanisms:

1. **Internal Timer**: Pings every 14 minutes
2. **Cron Backup**: Secondary cron-based ping
3. **Health Endpoint**: `/health` for external monitoring

### External Keep-Alive (Optional)
For extra reliability, set up external pings:

- **Cron-job.org**: Free service, ping every 14 minutes
- **UptimeRobot**: Free monitoring with alerts
- **AWS Lambda**: Serverless ping function

## 📱 Supported Integrations

### ✅ Ready to Use
- WhatsApp (via Baileys)
- Telegram (via grammY)
- Gmail (OAuth)
- Google Calendar
- Chrome Browser Automation
- Claude, ChatGPT, Gemini

### 🔧 Custom Skills Included
- LinkedIn Integration
- Custom Website Integration (assistance-three.vercel.app)
- Instagram Automation (template)
- X/Twitter Integration (template)
- YouTube Management (template)

## 🛠️ Development

### Local Setup
```bash
# Clone repository
git clone <your-repo-url>
cd openclaw-render-deployment

# Install dependencies
npm install

# Install OpenClaw globally
npm install -g openclaw

# Copy environment file
cp .env.example .env

# Edit .env with your API keys
nano .env

# Setup OpenClaw
node scripts/setup-openclaw.js

# Start development server
npm run dev
```

### Adding Custom Skills
1. Create new skill file in `skills/` directory
2. Follow the pattern in existing skill files
3. Register skill in OpenClaw configuration
4. Restart the service

## 📊 Monitoring

### Built-in Endpoints
- `/` - Dashboard and status
- `/health` - Health check (for keep-alive)
- `/status` - Service status JSON
- `/setup` - Setup guide

### Logs
Monitor your deployment:
- **Render Dashboard**: View real-time logs
- **Health Checks**: Monitor `/health` endpoint
- **Keep-alive Status**: Check console logs for ping status

## 🔒 Security

### Default Security
- Environment variables for sensitive data
- Secure token generation
- HTTPS enforcement on Render
- Input validation on all endpoints

### Production Hardening
- Set strong `GATEWAY_TOKEN`
- Enable OpenClaw sandbox mode for groups
- Use webhook secrets for external integrations
- Monitor access logs

## 🚨 Troubleshooting

### Common Issues

**Service Spinning Down**
- Check `RENDER_EXTERNAL_URL` is set correctly
- Monitor keep-alive logs
- Verify health endpoint responds

**OpenClaw Not Starting**
- Check API keys are valid
- Verify Node.js version (requires 22+)
- Check OpenClaw configuration file

**Integration Failures**
- Verify API keys and tokens
- Check rate limits
- Review integration-specific logs

### Getting Help
1. Check the [OpenClaw Documentation](https://docs.openclaw.ai)
2. Review Render logs in dashboard
3. Test endpoints manually
4. Check GitHub issues

## 📈 Scaling

### When to Upgrade
- Memory usage consistently > 400MB
- Response times > 2 seconds
- Keep-alive failures
- Need for persistent storage

### Upgrade Options
- **Render Starter**: $7/month, no spin-down
- **Railway**: $5/month, better for long-running services
- **VPS**: $5-10/month, full control

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Add your improvements
4. Test thoroughly
5. Submit pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🙏 Acknowledgments

- [OpenClaw Team](https://github.com/openclaw/openclaw) for the amazing AI assistant
- [Render](https://render.com) for free hosting
- Community contributors and testers

---

**Ready to deploy your AI assistant?** Click the deploy button above or follow the manual setup guide!

🦞 **Happy Clawing!**
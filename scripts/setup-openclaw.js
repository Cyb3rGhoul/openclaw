#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🦞 OpenClaw Setup Script');
console.log('========================');

// Create OpenClaw config directory
const openclawHome = process.env.OPENCLAW_HOME || path.join(process.env.HOME || '/tmp', '.openclaw');
const configPath = path.join(openclawHome, 'openclaw.json');

console.log(`📁 Creating OpenClaw directory: ${openclawHome}`);
fs.mkdirSync(openclawHome, { recursive: true });

// Basic OpenClaw configuration
const config = {
  "gateway": {
    "port": 8080,
    "host": "0.0.0.0",
    "token": process.env.GATEWAY_TOKEN || "secure-token-" + Math.random().toString(36).substring(7)
  },
  "agents": {
    "defaults": {
      "model": {
        "provider": "anthropic",
        "name": "claude-3-5-sonnet-20241022"
      },
      "sandbox": {
        "mode": "off"
      }
    }
  },
  "channels": {
    "telegram": {
      "enabled": !!process.env.TELEGRAM_BOT_TOKEN,
      "token": process.env.TELEGRAM_BOT_TOKEN
    },
    "whatsapp": {
      "enabled": !!process.env.WHATSAPP_SESSION_ID,
      "sessionId": process.env.WHATSAPP_SESSION_ID || "default"
    }
  },
  "models": {
    "anthropic": {
      "apiKey": process.env.ANTHROPIC_API_KEY
    },
    "openai": {
      "apiKey": process.env.OPENAI_API_KEY
    },
    "google": {
      "apiKey": process.env.GOOGLE_API_KEY
    }
  },
  "skills": {
    "enabled": true,
    "autoInstall": true,
    "clawhub": {
      "enabled": true
    }
  }
};

// Write configuration
console.log('⚙️  Writing OpenClaw configuration...');
fs.writeFileSync(configPath, JSON.stringify(config, null, 2));

// Create skills directory
const skillsPath = path.join(openclawHome, 'skills');
fs.mkdirSync(skillsPath, { recursive: true });

// Create workspace directory
const workspacePath = path.join(openclawHome, 'workspace');
fs.mkdirSync(workspacePath, { recursive: true });

console.log('✅ OpenClaw setup complete!');
console.log(`📄 Config file: ${configPath}`);
console.log(`🛠️  Skills directory: ${skillsPath}`);
console.log(`💼 Workspace directory: ${workspacePath}`);

// Check for required environment variables
console.log('\n🔍 Checking environment variables...');
const requiredVars = ['ANTHROPIC_API_KEY', 'OPENAI_API_KEY', 'GOOGLE_API_KEY'];
const missingVars = requiredVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0) {
  console.log('⚠️  Missing environment variables:');
  missingVars.forEach(varName => console.log(`   - ${varName}`));
  console.log('\n💡 Set at least one AI model API key to continue.');
} else {
  console.log('✅ All required environment variables are set!');
}

console.log('\n🚀 Ready to start OpenClaw!');
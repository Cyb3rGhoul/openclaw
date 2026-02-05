// Custom skill for integrating with assistance-three.vercel.app
const axios = require('axios');

class CustomWebsiteIntegration {
  constructor() {
    this.name = 'custom-website-integration';
    this.description = 'Integration with assistance-three.vercel.app website';
    this.websiteUrl = process.env.CUSTOM_WEBSITE_URL || 'https://assistance-three.vercel.app';
    this.apiKey = process.env.CUSTOM_WEBSITE_API_KEY;
  }

  // Tool definitions for OpenClaw
  getTools() {
    return [
      {
        name: 'website_query',
        description: 'Query the custom website for information',
        parameters: {
          type: 'object',
          properties: {
            query: {
              type: 'string',
              description: 'The query to send to the website'
            },
            endpoint: {
              type: 'string',
              description: 'Specific API endpoint to call',
              default: '/api/query'
            }
          },
          required: ['query']
        }
      },
      {
        name: 'website_update',
        description: 'Update content on the custom website',
        parameters: {
          type: 'object',
          properties: {
            content: {
              type: 'string',
              description: 'Content to update'
            },
            section: {
              type: 'string',
              description: 'Section of the website to update'
            }
          },
          required: ['content', 'section']
        }
      },
      {
        name: 'website_status',
        description: 'Check the status of the custom website',
        parameters: {
          type: 'object',
          properties: {}
        }
      }
    ];
  }

  // Execute website query
  async executeWebsiteQuery(params) {
    try {
      const { query, endpoint = '/api/query' } = params;
      
      const response = await axios.post(`${this.websiteUrl}${endpoint}`, {
        query: query
      }, {
        headers: {
          'Content-Type': 'application/json',
          ...(this.apiKey && { 'Authorization': `Bearer ${this.apiKey}` })
        },
        timeout: 10000
      });

      return {
        success: true,
        data: response.data,
        message: 'Website query executed successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        message: 'Failed to query website'
      };
    }
  }

  // Update website content
  async executeWebsiteUpdate(params) {
    try {
      const { content, section } = params;
      
      const response = await axios.put(`${this.websiteUrl}/api/update`, {
        content: content,
        section: section
      }, {
        headers: {
          'Content-Type': 'application/json',
          ...(this.apiKey && { 'Authorization': `Bearer ${this.apiKey}` })
        },
        timeout: 10000
      });

      return {
        success: true,
        data: response.data,
        message: 'Website updated successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        message: 'Failed to update website'
      };
    }
  }

  // Check website status
  async executeWebsiteStatus() {
    try {
      const response = await axios.get(`${this.websiteUrl}/api/status`, {
        timeout: 5000
      });

      return {
        success: true,
        status: 'online',
        data: response.data,
        responseTime: response.headers['x-response-time'] || 'unknown',
        message: 'Website is online and responding'
      };
    } catch (error) {
      return {
        success: false,
        status: 'offline',
        error: error.message,
        message: 'Website is not responding'
      };
    }
  }

  // Main execution handler
  async execute(toolName, params) {
    console.log(`🌐 Executing ${toolName} with params:`, params);

    switch (toolName) {
      case 'website_query':
        return await this.executeWebsiteQuery(params);
      case 'website_update':
        return await this.executeWebsiteUpdate(params);
      case 'website_status':
        return await this.executeWebsiteStatus(params);
      default:
        return {
          success: false,
          error: `Unknown tool: ${toolName}`,
          message: 'Tool not found'
        };
    }
  }
}

module.exports = CustomWebsiteIntegration;
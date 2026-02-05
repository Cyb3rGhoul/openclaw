// Custom skill for LinkedIn integration
const axios = require('axios');

class LinkedInIntegration {
  constructor() {
    this.name = 'linkedin-integration';
    this.description = 'Integration with LinkedIn for posting and messaging';
    this.clientId = process.env.LINKEDIN_CLIENT_ID;
    this.clientSecret = process.env.LINKEDIN_CLIENT_SECRET;
    this.accessToken = process.env.LINKEDIN_ACCESS_TOKEN;
    this.baseUrl = 'https://api.linkedin.com/v2';
  }

  getTools() {
    return [
      {
        name: 'linkedin_post',
        description: 'Create a post on LinkedIn',
        parameters: {
          type: 'object',
          properties: {
            text: {
              type: 'string',
              description: 'The text content of the post'
            },
            visibility: {
              type: 'string',
              description: 'Post visibility (PUBLIC, CONNECTIONS)',
              default: 'PUBLIC'
            }
          },
          required: ['text']
        }
      },
      {
        name: 'linkedin_profile',
        description: 'Get LinkedIn profile information',
        parameters: {
          type: 'object',
          properties: {
            fields: {
              type: 'string',
              description: 'Comma-separated list of fields to retrieve',
              default: 'id,firstName,lastName,headline'
            }
          }
        }
      },
      {
        name: 'linkedin_connections',
        description: 'Get LinkedIn connections',
        parameters: {
          type: 'object',
          properties: {
            start: {
              type: 'number',
              description: 'Starting position',
              default: 0
            },
            count: {
              type: 'number',
              description: 'Number of connections to retrieve',
              default: 10
            }
          }
        }
      }
    ];
  }

  async executeLinkedInPost(params) {
    try {
      const { text, visibility = 'PUBLIC' } = params;

      if (!this.accessToken) {
        return {
          success: false,
          error: 'LinkedIn access token not configured',
          message: 'Please set LINKEDIN_ACCESS_TOKEN environment variable'
        };
      }

      const postData = {
        author: `urn:li:person:${await this.getPersonId()}`,
        lifecycleState: 'PUBLISHED',
        specificContent: {
          'com.linkedin.ugc.ShareContent': {
            shareCommentary: {
              text: text
            },
            shareMediaCategory: 'NONE'
          }
        },
        visibility: {
          'com.linkedin.ugc.MemberNetworkVisibility': visibility
        }
      };

      const response = await axios.post(`${this.baseUrl}/ugcPosts`, postData, {
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json',
          'X-Restli-Protocol-Version': '2.0.0'
        }
      });

      return {
        success: true,
        data: response.data,
        message: 'LinkedIn post created successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data || error.message,
        message: 'Failed to create LinkedIn post'
      };
    }
  }

  async executeLinkedInProfile(params) {
    try {
      const { fields = 'id,firstName,lastName,headline' } = params;

      if (!this.accessToken) {
        return {
          success: false,
          error: 'LinkedIn access token not configured',
          message: 'Please set LINKEDIN_ACCESS_TOKEN environment variable'
        };
      }

      const response = await axios.get(`${this.baseUrl}/people/~:(${fields})`, {
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      return {
        success: true,
        data: response.data,
        message: 'LinkedIn profile retrieved successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data || error.message,
        message: 'Failed to retrieve LinkedIn profile'
      };
    }
  }

  async executeLinkedInConnections(params) {
    try {
      const { start = 0, count = 10 } = params;

      if (!this.accessToken) {
        return {
          success: false,
          error: 'LinkedIn access token not configured',
          message: 'Please set LINKEDIN_ACCESS_TOKEN environment variable'
        };
      }

      const response = await axios.get(`${this.baseUrl}/people/~/connections`, {
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json'
        },
        params: {
          start: start,
          count: count
        }
      });

      return {
        success: true,
        data: response.data,
        message: 'LinkedIn connections retrieved successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data || error.message,
        message: 'Failed to retrieve LinkedIn connections'
      };
    }
  }

  async getPersonId() {
    try {
      const response = await axios.get(`${this.baseUrl}/people/~:(id)`, {
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json'
        }
      });
      return response.data.id;
    } catch (error) {
      throw new Error('Failed to get person ID');
    }
  }

  async execute(toolName, params) {
    console.log(`🔗 Executing LinkedIn ${toolName} with params:`, params);

    switch (toolName) {
      case 'linkedin_post':
        return await this.executeLinkedInPost(params);
      case 'linkedin_profile':
        return await this.executeLinkedInProfile(params);
      case 'linkedin_connections':
        return await this.executeLinkedInConnections(params);
      default:
        return {
          success: false,
          error: `Unknown tool: ${toolName}`,
          message: 'Tool not found'
        };
    }
  }
}

module.exports = LinkedInIntegration;
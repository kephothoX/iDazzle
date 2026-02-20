/**
 * Simple API test script
 * Run with: node test-api.js
 */

const BASE_URL = process.env.API_URL || 'http://localhost:4200';

async function testEndpoint(method, path, body = null) {
    const url = `${BASE_URL}${path}`;
    console.log(`\n${method} ${url}`);
    
    try {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
            }
        };
        
        if (body) {
            options.body = JSON.stringify(body);
        }
        
        const response = await fetch(url, options);
        const data = await response.json();
        
        console.log(`Status: ${response.status}`);
        console.log('Response:', JSON.stringify(data, null, 2));
        
        return { success: response.ok, data };
    } catch (error) {
        console.error('Error:', error.message);
        return { success: false, error: error.message };
    }
}

async function runTests() {
    console.log('🧪 Testing IDazzle API Endpoints');
    console.log('================================');
    
    // Test health endpoint
    await testEndpoint('GET', '/health');
    
    // Test API info
    await testEndpoint('GET', '/api');
    
    // Test face analysis
    await testEndpoint('POST', '/api/youcam/face-analysis', {
        image: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
    });
    
    // Test skin analysis
    await testEndpoint('POST', '/api/youcam/skin-analysis', {
        image: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
    });
    
    // Test beauty score
    await testEndpoint('POST', '/api/youcam/beauty-score', {
        image: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
    });
    
    console.log('\n✅ Tests completed!');
}

runTests().catch(console.error);

'use client';

import { useState } from 'react';
import axios from 'axios';

export default function TestAPIPage() {
  const [apiResponse, setApiResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const testAPI = async () => {
    setLoading(true);
    setError(null);
    setApiResponse(null);

    try {
      const response = await axios.get('https://layer3.xyz/api/assignment/users');
      console.log('Full API Response:', response);
      setApiResponse({
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
        data: response.data,
        dataType: typeof response.data,
        isArray: Array.isArray(response.data),
        length: Array.isArray(response.data) ? response.data.length : 'N/A'
      });
    } catch (err: any) {
      console.error('API Error:', err);
      setError(err.message || 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Layer3 API Test</h1>
        
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Test Layer3 API Endpoint</h2>
          <p className="text-gray-600 mb-4">
            Testing: <code className="bg-gray-100 px-2 py-1 rounded">https://layer3.xyz/api/assignment/users</code>
          </p>
          
          <button
            onClick={testAPI}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Testing...' : 'Test API'}
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
            <h3 className="text-red-800 font-semibold mb-2">API Error</h3>
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {apiResponse && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">API Response Details</h2>
            <div className="space-y-4">
              <div>
                <strong>Status:</strong> {apiResponse.status} {apiResponse.statusText}
              </div>
              <div>
                <strong>Data Type:</strong> {apiResponse.dataType}
              </div>
              <div>
                <strong>Is Array:</strong> {apiResponse.isArray ? 'Yes' : 'No'}
              </div>
              <div>
                <strong>Data Length:</strong> {apiResponse.length}
              </div>
              <div>
                <strong>Response Data:</strong>
                <pre className="bg-gray-100 p-4 rounded-lg mt-2 overflow-auto text-sm">
                  {JSON.stringify(apiResponse.data, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        )}

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-8">
          <h3 className="text-blue-800 font-semibold mb-2">What This Test Shows</h3>
          <ul className="text-blue-700 space-y-1 text-sm">
            <li>• Whether the API endpoint is accessible</li>
            <li>• What data structure is returned</li>
            <li>• Any error messages or status codes</li>
            <li>• Data format and content</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';

export function DatabaseTest() {
  const [testResults, setTestResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const addLog = (message: string) => {
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  const testDatabase = async () => {
    setLoading(true);
    setTestResults([]);
    
    try {
      addLog('Starting database connection test...');
      
      // Test 1: Check if we can connect to Supabase
      addLog('Testing Supabase connection...');
      const { data: connectionTest, error: connectionError } = await supabase
        .from('tutorials')
        .select('count')
        .limit(1);
      
      if (connectionError) {
        addLog(`❌ Connection failed: ${connectionError.message}`);
        return;
      }
      
      addLog('✅ Supabase connection successful');
      
      // Test 2: Check if tutorials table exists and has data
      addLog('Testing tutorials table...');
      const { data: tutorials, error: tutorialsError } = await supabase
        .from('tutorials')
        .select('*')
        .limit(5);
      
      if (tutorialsError) {
        addLog(`❌ Tutorials table error: ${tutorialsError.message}`);
        return;
      }
      
      if (!tutorials || tutorials.length === 0) {
        addLog('⚠️ Tutorials table exists but has no data');
        addLog('Please run the supabase-setup.sql script first');
        return;
      }
      
      addLog(`✅ Tutorials table has ${tutorials.length} records`);
      tutorials.forEach((tutorial, index) => {
        addLog(`  Tutorial ${index + 1}: ID=${tutorial.id}, Title="${tutorial.title}"`);
      });
      
      // Test 3: Check if tutorial_steps table exists and has data
      addLog('Testing tutorial_steps table...');
      const { data: steps, error: stepsError } = await supabase
        .from('tutorial_steps')
        .select('*')
        .limit(10);
      
      if (stepsError) {
        addLog(`❌ Tutorial_steps table error: ${stepsError.message}`);
        return;
      }
      
      if (!steps || steps.length === 0) {
        addLog('⚠️ Tutorial_steps table exists but has no data');
        addLog('Please run the supabase-setup.sql script first');
        return;
      }
      
      addLog(`✅ Tutorial_steps table has ${steps.length} records`);
      
      // Test 4: Test the relationship between tables
      addLog('Testing table relationships...');
      const { data: relationship, error: relError } = await supabase
        .from('tutorials')
        .select(`
          id,
          title,
          tutorial_steps!inner(id, step_number, step_title)
        `)
        .limit(3);
      
      if (relError) {
        addLog(`❌ Relationship test failed: ${relError.message}`);
        return;
      }
      
      addLog(`✅ Relationship test successful - found ${relationship?.length || 0} tutorials with steps`);
      
      addLog('🎉 All database tests passed!');
      
    } catch (error) {
      addLog(`❌ Unexpected error: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Database Connection Test</h2>
      
      <button
        onClick={testDatabase}
        disabled={loading}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 mb-4"
      >
        {loading ? 'Testing...' : 'Run Database Test'}
      </button>
      
      <div className="bg-gray-100 p-4 rounded max-h-96 overflow-y-auto">
        <h3 className="font-semibold mb-2">Test Results:</h3>
        {testResults.length === 0 ? (
          <p className="text-gray-500">Click "Run Database Test" to start testing</p>
        ) : (
          <div className="space-y-1">
            {testResults.map((result, index) => (
              <div key={index} className="text-sm font-mono">
                {result}
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded">
        <h3 className="font-semibold text-yellow-800 mb-2">Instructions:</h3>
        <ol className="text-sm text-yellow-700 space-y-1">
          <li>1. Run this test to check your database connection</li>
          <li>2. If tables don't exist, run the supabase-setup.sql script</li>
          <li>3. If connection fails, check your Supabase credentials</li>
          <li>4. Check the browser console for additional logs</li>
        </ol>
      </div>
    </div>
  );
}



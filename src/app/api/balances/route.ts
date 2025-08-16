import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import { trackAPIError } from '../../../lib/errorTracker';

export async function GET(request: NextRequest) {
  console.log('🚀 Server: /api/balances route called');
  console.log('🌐 Request URL:', request.url);
  
  const { searchParams } = new URL(request.url);
  const address = searchParams.get('address');
  
  console.log('📍 Address parameter:', address);

  if (!address) {
    console.log('❌ No address provided');
    return NextResponse.json({ error: 'Address parameter is required' }, { status: 400 });
  }

  try {
    console.log('🔍 Server: Fetching balances for address:', address);
    console.log('🔑 Server: Etherscan V2 Multichain API key:', process.env.ETHERSCAN_API_KEY);
    console.log('⛓️ Server: Will fetch balances for 7 chains using single API key');

    const chains = [
      { 
        id: 1, 
        name: 'ethereum', 
        chainName: 'ethereum'
      },
      { 
        id: 137, 
        name: 'polygon', 
        chainName: 'polygon'
      },
      { 
        id: 56, 
        name: 'bsc', 
        chainName: 'bsc'
      },
      { 
        id: 42161, 
        name: 'arbitrum', 
        chainName: 'arbitrum'
      },
      { 
        id: 10, 
        name: 'optimism', 
        chainName: 'optimism'
      },
      { 
        id: 8453, 
        name: 'base', 
        chainName: 'base'
      },
      { 
        id: 43114, 
        name: 'avalanche', 
        chainName: 'avalanche'
      }
    ];

    // Process chains sequentially with delays to respect rate limit (5 calls per second)
    const results: any = {};
    
    for (const chain of chains) {
      try {
        const apiKey = process.env.ETHERSCAN_API_KEY;
        
        if (!apiKey) {
          console.log(`⚠️ ${chain.name}: No Etherscan API key available, skipping`);
          results[chain.name] = '0.0000';
          continue;
        }

        console.log(`🌐 ${chain.name} API call to Etherscan V2 API`);
        console.log(`🔑 Using API key:`, apiKey);
        console.log(`📍 Address:`, address);
        console.log(`⛓️ Chain ID:`, chain.id);
        
        // Use Etherscan V2 Multichain API
        const response = await axios.get('https://api.etherscan.io/v2/api', {
          params: {
            chainid: chain.id,
            module: 'account',
            action: 'balance',
            address,
            apikey: apiKey
          }
        });

        console.log(`🔍 ${chain.name} full response:`, JSON.stringify(response.data, null, 2));

        if (response.data.status === '1') {
          const balanceInEth = parseFloat(response.data.result) / Math.pow(10, 18);
          console.log(`✅ ${chain.name} balance: ${balanceInEth.toFixed(4)} ETH`);
          results[chain.name] = balanceInEth.toFixed(4);
        } else {
          console.log(`❌ ${chain.name} API error:`, response.data.message);
          console.log(`❌ ${chain.name} API result:`, response.data.result);
          
          // Track API errors for the error banner
          trackAPIError(`${response.data.message}: ${response.data.result}`, chain.name);
          
          results[chain.name] = '0.0000';
        }
        
        // Add delay between API calls to respect rate limit (5 calls per second = 200ms between calls)
        if (chain !== chains[chains.length - 1]) { // Don't delay after the last call
          console.log(`⏳ Waiting 200ms before next API call to respect rate limit...`);
          await new Promise(resolve => setTimeout(resolve, 200));
        }
        
      } catch (error) {
        console.error(`❌ Error fetching ${chain.name} balance:`, error);
        
        // Track API errors for the error banner
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        trackAPIError(errorMessage, chain.name);
        
        results[chain.name] = '0.0000';
      }
    }

    const result = results;

    console.log('✅ Final balances:', result);
    console.log('🚀 Server: Returning response');
    return NextResponse.json(result);

  } catch (error) {
    console.error('❌ Server error:', error);
    return NextResponse.json({ error: 'Failed to fetch balances' }, { status: 500 });
  }
}

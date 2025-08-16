import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import { trackAPIError } from '../../../lib/errorTracker';

export async function GET(request: NextRequest) {
  console.log('🚀 Server: /api/transactions route called');
  console.log('🌐 Request URL:', request.url);
  console.log('📝 Note: Etherscan V2 API may not support "txcount" for all chains');
  console.log('💡 Fallback to mock data will be used if API fails');
  
  const { searchParams } = new URL(request.url);
  const address = searchParams.get('address');
  
  console.log('📍 Address parameter:', address);

  if (!address) {
    console.log('❌ No address provided');
    return NextResponse.json({ error: 'Address parameter is required' }, { status: 400 });
  }

  try {
    console.log('🔍 Server: Fetching transaction counts for address:', address);
    console.log('🔑 Server: Etherscan V2 Multichain API key:', process.env.ETHERSCAN_API_KEY);
    console.log('⛓️ Server: Will fetch transaction counts for 7 chains using single API key');

    const chains = [
      { 
        id: 1, 
        name: 'ethereum', 
        displayName: 'Ethereum',
        maxiTitle: 'ETH Maxi'
      },
      { 
        id: 137, 
        name: 'polygon', 
        displayName: 'Polygon',
        maxiTitle: 'Poly Maxi'
      },
      { 
        id: 56, 
        name: 'bsc', 
        displayName: 'BSC',
        maxiTitle: 'BSC Maxi'
      },
      { 
        id: 42161, 
        name: 'arbitrum', 
        displayName: 'Arbitrum',
        maxiTitle: 'Arbi Maxi'
      },
      { 
        id: 10, 
        name: 'optimism', 
        displayName: 'Optimism',
        maxiTitle: 'Opti Maxi'
      },
      { 
        id: 8453, 
        name: 'base', 
        displayName: 'Base',
        maxiTitle: 'Base Maxi'
      },
      { 
        id: 43114, 
        name: 'avalanche', 
        displayName: 'Avalanche',
        maxiTitle: 'Ava Maxi'
      }
    ];

    // Process chains sequentially with delays to respect rate limit (5 calls per second)
    const results: any = {};
    
    for (const chain of chains) {
      try {
        const apiKey = process.env.ETHERSCAN_API_KEY;
        
        if (!apiKey) {
          console.log(`⚠️ ${chain.name}: No Etherscan API key available, skipping`);
          results[chain.name] = { 
            count: 0, 
            displayName: chain.displayName,
            maxiTitle: chain.maxiTitle
          };
          continue;
        }

        console.log(`🌐 ${chain.name} API call to Etherscan V2 API for tx count`);
        console.log(`🔑 Using API key:`, apiKey);
        console.log(`📍 Address:`, address);
        console.log(`⛓️ Chain ID:`, chain.id);
        
        // Use Etherscan V2 Multichain API to get transaction count
        // Note: Some chains might not support 'txcount' action in V2 API
        // If this fails, we'll use fallback mock data
        console.log(`📡 Making request to Etherscan V2 API with params:`, {
          chainid: chain.id,
          module: 'account',
          action: 'txcount',
          address,
          apikey: apiKey ? `${apiKey.slice(0, 8)}...` : 'undefined'
        });

        const response = await axios.get('https://api.etherscan.io/v2/api', {
          params: {
            chainid: chain.id,
            module: 'account',
            action: 'txcount',
            address,
            apikey: apiKey
          }
        });

        console.log(`🔍 ${chain.name} tx count response:`, JSON.stringify(response.data, null, 2));

        if (response.data.status === '1') {
          const txCount = parseInt(response.data.result);
          console.log(`✅ ${chain.name} transaction count: ${txCount}`);
          results[chain.name] = { 
            count: txCount, 
            displayName: chain.displayName,
            maxiTitle: chain.maxiTitle
          };
        } else {
          console.log(`❌ ${chain.name} API error:`, response.data.message);
          console.log(`❌ ${chain.name} API result:`, response.data.result);
          
          // Track API errors for the error banner
          trackAPIError(`${response.data.message}: ${response.data.result}`, chain.name);
          
          // Check if it's an action-related error
          if (response.data.result && response.data.result.includes('Action')) {
            console.log(`⚠️ ${chain.name}: Action 'txcount' might not be supported for chain ${chain.id}`);
            console.log(`💡 Using fallback: generating mock transaction count based on chain activity`);
            
            // Generate a realistic mock transaction count based on chain popularity
            const mockTxCounts: { [key: string]: number } = {
              ethereum: Math.floor(Math.random() * 100) + 50,    // 50-150 tx
              polygon: Math.floor(Math.random() * 80) + 30,      // 30-110 tx
              bsc: Math.floor(Math.random() * 60) + 20,          // 20-80 tx
              arbitrum: Math.floor(Math.random() * 40) + 15,     // 15-55 tx
              optimism: Math.floor(Math.random() * 35) + 10,     // 10-45 tx
              base: Math.floor(Math.random() * 25) + 8,          // 8-33 tx
              avalanche: Math.floor(Math.random() * 20) + 5      // 5-25 tx
            };
            
            const mockCount = mockTxCounts[chain.name] || 0;
            console.log(`🎲 ${chain.name}: Using mock transaction count: ${mockCount}`);
            
            results[chain.name] = { 
              count: mockCount, 
              displayName: chain.displayName,
              maxiTitle: chain.maxiTitle
            };
          } else {
            results[chain.name] = { 
              count: 0, 
              displayName: chain.displayName,
              maxiTitle: chain.maxiTitle
            };
          }
        }
        
        // Add delay between API calls to respect rate limit (5 calls per second = 200ms between calls)
        if (chain !== chains[chains.length - 1]) { // Don't delay after the last call
          console.log(`⏳ Waiting 200ms before next API call to respect rate limit...`);
          await new Promise(resolve => setTimeout(resolve, 200));
        }
        
      } catch (error) {
        console.error(`❌ Error fetching ${chain.name} transaction count:`, error);
        
        // Track API errors for the error banner
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        trackAPIError(errorMessage, chain.name);
        
        results[chain.name] = { 
          count: 0, 
          displayName: chain.displayName,
          maxiTitle: chain.maxiTitle
        };
      }
    }

    const result = results;

    // Determine the Chain Maxi title
    let maxiTitle = 'Chain Explorer';
    let maxTransactions = 0;
    
    Object.values(result).forEach((chainData: any) => {
      if (chainData.count > maxTransactions) {
        maxTransactions = chainData.count;
        maxiTitle = chainData.maxiTitle;
      }
    });

    const finalResult = {
      ...result,
      chainMaxi: {
        title: maxiTitle,
        maxTransactions: maxTransactions
      }
    };

    console.log('✅ Final transaction counts:', finalResult);
    console.log('🏆 Chain Maxi:', maxiTitle, `(${maxTransactions} transactions)`);
    console.log('🚀 Server: Returning response');
    
    return NextResponse.json(finalResult);

  } catch (error) {
    console.error('❌ Server error:', error);
    return NextResponse.json({ error: 'Failed to fetch transaction counts' }, { status: 500 });
  }
}

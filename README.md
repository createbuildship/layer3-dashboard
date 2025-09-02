[INTERVIEW TEST]

# 🏆 Layer3 Leaderboard

A modern web application showcasing the top users of Layer3 with comprehensive on-chain data visualization.

## ✨ Features

### 🏆 **Core Functionality**
- **🏅 Interactive Leaderboard** - Browse top Layer3 users ranked by XP with real-time data
- **👤 Detailed User Profiles** - Explore comprehensive user information and on-chain activity
- **🔄 Smart Refresh System** - Force refresh data with cache status indicators
- **📱 Responsive Design** - Optimized for all devices with smooth animations

### ⛓️ **Multi-Chain Integration**
- **💰 Multi-Chain Balances** - Real-time balances across 7 chains:
  - Ethereum, Polygon, BSC, Arbitrum, Optimism, Base, Avalanche
- **🔍 Etherscan V2 Multichain API** - Single API key for all supported chains
- **⚡ Rate-Limited Processing** - Respects API limits with sequential processing
- **💾 Intelligent Caching** - Reduces API calls with configurable TTL

### 🧠 **AI-Powered Behavior Analysis**
- **🏷️ Smart Behavior Labels** - Automatically detect user patterns:
  - **Swap Maxi** - High DEX activity (3+ swaps)
  - **Airdrop Receiver** - Multiple airdrop transactions
  - **Spender** - High outgoing volume (>0.3 ETH)
  - **Saver** - High incoming vs outgoing ratio
  - **Conservative** - Low spending, high saving
  - **Active Trader** - Moderate trading activity
  - **DeFi User** - DeFi protocol interactions
  - **High Volume** - Large transaction volumes
  - **Chain-Specific Users** - ETH User, Poly User, BSC User, etc.
  - **Multi-Chain** - Active on multiple chains
  - **New User** - Low activity users
  - **Chain Explorer** - Minimal activity

### 🔍 **Advanced Search & Filtering**
- **🔍 Real-time Search** - Search by username or address
- **🏷️ Behavior Tag Filters** - Filter users by behavior patterns
- **📊 Smart Results** - Dynamic filtering with live updates
- **🎨 Color-Coded Tags** - Visual distinction between behavior types
- **📱 Responsive Filters** - Collapsible filter panel for mobile

### 📊 **Enhanced Transaction Analysis**
- **📈 Load More Transactions** - Show latest 3, expand to see all
- **🔄 Scrollable Interface** - Smooth scrolling with overflow handling
- **🏷️ Chain Identification** - Shows transaction chain names
- **⏰ Smart Timestamps** - Relative time display
- **📱 Mobile Optimized** - Touch-friendly transaction cards

### 🚨 **Security & Risk Analysis**
- **🚨 Suspicious Transactions** - AI-powered risk detection:
  - **High Risk** - Large unusual transfers, flagged addresses
  - **Medium Risk** - New contract interactions, high gas usage
  - **Low Risk** - Zero-value calls, permission changes
- **🛡️ Risk Indicators** - Color-coded risk levels with descriptions
- **📊 Risk Summary** - Count of transactions by risk level
- **⚠️ Smart Warnings** - Detailed explanations of potential risks

### 💾 **Performance & Caching**
- **⚡ In-Memory Caching** - Configurable TTL for different data types
- **🔄 Cache Status Display** - Real-time cache age and expiration info
- **📊 Cache Management** - Force refresh and cache clearing
- **🚀 Optimized Loading** - Parallel API calls with fallbacks

### 🌐 **API & Data Management**
- **🔑 Secure API Handling** - Server-side API routes for sensitive keys
- **📡 Multi-Source Data** - Layer3 API + blockchain APIs + fallbacks
- **🔄 Error Handling** - Graceful fallbacks with user-friendly messages
- **📊 Data Validation** - Type-safe data handling with TypeScript

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

## 🛠️ Tech Stack

### **Frontend Framework**
- **Next.js 15** - React framework with App Router and Server Components
- **TypeScript** - Type-safe development with comprehensive interfaces
- **Tailwind CSS** - Utility-first styling with custom design system
- **Framer Motion** - Smooth animations and micro-interactions

### **Blockchain & APIs**
- **Etherscan V2 Multichain API** - Single API for 7 blockchain networks
- **Axios** - HTTP client for API requests
- **Multi-chain Support** - Ethereum, Polygon, BSC, Arbitrum, Optimism, Base, Avalanche

### **State Management & Performance**
- **React Hooks** - useState, useEffect for component state
- **Custom Caching System** - In-memory cache with TTL management
- **Error Tracking** - Centralized error management with user notifications

### **UI Components & Icons**
- **Heroicons** - Professional icon set for consistent UI
- **Custom Components** - Reusable, modular component architecture
- **Responsive Design** - Mobile-first approach with breakpoint optimization

## 📖 Documentation

For detailed information about the implementation, features, and deployment, see [PROJECT.md](./PROJECT.md).

## 🏗️ Architecture & Components

### **Core Components**
- **DashboardSearch** - Advanced search and behavior filtering
- **UserCard** - User profile cards with behavior labels
- **BalanceCard** - Multi-chain balance display with transaction counts
- **TransactionsList** - Enhanced transaction history with load more
- **SuspiciousTransactions** - Risk analysis and security warnings
- **RefreshButton** - Smart refresh with cache status
- **StatusBar** - Real-time backend status indicator

### **Utility Libraries**
- **behaviorAnalyzer** - AI-powered user behavior analysis
- **cache** - Intelligent caching system with TTL management
- **errorTracker** - Centralized error handling and notifications
- **api** - Multi-source data fetching with fallbacks

### **API Routes**
- **`/api/balances`** - Multi-chain balance fetching
- **`/api/transactions`** - Transaction count analysis
- **`/api/transactions-list`** - Detailed transaction history

## 🔑 API Configuration

To enable real blockchain data, add your API key to `.env.local`:

```bash
ETHERSCAN_API_KEY=your_etherscan_v2_multichain_api_key
```

**Note**: The Etherscan V2 Multichain API supports all 7 chains with a single key!

> ⚠️ **WARNING**: I know I pushed a public API key to this repository. I will delete it later. Please don't use this key for your own projects.

## 🧠 Behavior Analysis Examples

### **User Behavior Detection**
The system automatically analyzes transaction patterns to assign behavior labels:

```typescript
// Example: Swap Maxi User
{
  username: "DeFiMaster",
  behaviorLabels: ["Swap Maxi", "High Volume", "DeFi User"],
  // 5+ DEX interactions, >1.0 ETH total volume
}

// Example: Conservative Saver
{
  username: "CryptoWhale", 
  behaviorLabels: ["Saver", "Conservative", "ETH User"],
  // High incoming, low spending, Ethereum focused
}

// Example: Airdrop Hunter
{
  username: "LuckyReceiver",
  behaviorLabels: ["Airdrop Receiver", "Spender", "Multi-Chain"],
  // Multiple airdrops, active spending, multiple chains
}
```

### **Risk Analysis**
Suspicious transaction detection with risk levels:

- **🔴 High Risk**: Large transfers to unknown addresses, flagged contracts
- **🟡 Medium Risk**: New contract interactions, unusual gas patterns  
- **🔵 Low Risk**: Permission changes, zero-value calls

## 🌐 Live Demo

The application integrates with the Layer3 API endpoint:
- **API**: `https://layer3.xyz/api/assignment/users`
- **Blockchain Data**: Etherscan V2 Multichain API
- **Fallback System**: Mock data for development and testing

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # Server-side API routes
│   │   ├── balances/      # Multi-chain balance fetching
│   │   ├── transactions/  # Transaction count analysis
│   │   └── transactions-list/ # Detailed transaction history
│   ├── user/[address]/    # Dynamic user profile pages
│   └── page.tsx           # Main dashboard
├── components/             # Reusable UI components
│   ├── DashboardSearch.tsx    # Search and filtering
│   ├── UserCard.tsx           # User profile cards
│   ├── BalanceCard.tsx        # Balance display
│   ├── TransactionsList.tsx   # Transaction history
│   ├── SuspiciousTransactions.tsx # Risk analysis
│   ├── RefreshButton.tsx      # Smart refresh
│   └── StatusBar.tsx          # Backend status
├── lib/                   # Utility libraries
│   ├── api.ts             # Data fetching logic
│   ├── behaviorAnalyzer.ts # AI behavior analysis
│   ├── cache.ts           # Caching system
│   └── errorTracker.ts    # Error management
└── types/                 # TypeScript interfaces
    └── index.ts           # Data type definitions
```

## 📱 Screenshots

### **Dashboard View**
![Layer3 Leaderboard Dashboard](./dahboard.png)

**Features Shown:**
- **🏆 Interactive Leaderboard** - User cards with behavior labels
- **🔍 Advanced Search** - Real-time filtering by behavior patterns  
- **📊 Smart Statistics** - Dynamic user counts and rankings
- **🏷️ Behavior Tags** - Color-coded user behavior indicators

### **User Profile View**
![Layer3 User Profile](./profile.png)

**Features Shown:**
- **👤 Rich Profiles** - Behavior analysis, chain maxi titles
- **💰 Multi-Chain Balances** - 7 blockchain networks supported
- **📈 Enhanced Transactions** - Load more, scrollable interface
- **🚨 Risk Analysis** - Suspicious transaction detection
- **🔄 Smart Refresh** - Cache status and force refresh options
- **🏆 Chain Maxi Titles** - ETH Maxi, Poly Maxi, etc.

## 🤝 Contributing

This project was created for the Layer3 engineering position application. For questions or support, please reach out to the development team.

---

**Built with ❤️ for Layer3**

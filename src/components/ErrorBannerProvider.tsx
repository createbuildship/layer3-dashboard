'use client';

import { useState, useEffect } from 'react';
import { errorTracker } from '../lib/errorTracker';
import StatusBar from './StatusBar';

export default function ErrorBannerProvider() {
  return <StatusBar />;
}

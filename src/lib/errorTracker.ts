interface APIError {
  id: string;
  message: string;
  timestamp: number;
  source: string;
  severity: 'warning' | 'error' | 'critical';
}

class ErrorTracker {
  private errors: APIError[] = [];
  private listeners: ((errors: APIError[]) => void)[] = [];

  addError(message: string, source: string, severity: 'warning' | 'error' | 'critical' = 'error') {
    console.log('🔍 ErrorTracker: addError called with:', { message, source, severity });
    
    const error: APIError = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      message,
      timestamp: Date.now(),
      source,
      severity
    };

    // Add to errors array
    this.errors.push(error);
    
    // Keep only last 20 errors to prevent memory issues
    if (this.errors.length > 20) {
      this.errors = this.errors.slice(-20);
    }

    // Notify listeners
    console.log('🔍 ErrorTracker: Notifying listeners, total errors:', this.errors.length);
    this.notifyListeners();
    
    console.log(`🚨 Error tracked: [${severity.toUpperCase()}] ${source}: ${message}`);
  }

  addAPIError(message: string, chain?: string) {
    console.log('🔍 ErrorTracker: addAPIError called with:', { message, chain });
    
    const source = chain ? `API (${chain})` : 'API';
    let severity: 'warning' | 'error' | 'critical' = 'error';
    
    // Determine severity based on error message
    if (message.includes('NOTOK')) {
      severity = 'critical';
    } else if (message.includes('rate limit') || message.includes('timeout')) {
      severity = 'warning';
    } else if (message.includes('API key') || message.includes('unauthorized')) {
      severity = 'critical';
    }

    console.log('🔍 ErrorTracker: Determined severity:', severity);
    this.addError(message, source, severity);
  }

  getErrors(): APIError[] {
    return [...this.errors];
  }

  getRecentErrors(minutes: number = 5): APIError[] {
    const cutoff = Date.now() - (minutes * 60 * 1000);
    return this.errors.filter(error => error.timestamp > cutoff);
  }

  getErrorsBySeverity(severity: 'warning' | 'error' | 'critical'): APIError[] {
    return this.errors.filter(error => error.severity === severity);
  }

  clearErrors() {
    this.errors = [];
    this.notifyListeners();
  }

  clearOldErrors(minutes: number = 30) {
    const cutoff = Date.now() - (minutes * 60 * 1000);
    this.errors = this.errors.filter(error => error.timestamp > cutoff);
    this.notifyListeners();
  }

  addListener(callback: (errors: APIError[]) => void) {
    this.listeners.push(callback);
    
    // Return unsubscribe function
    return () => {
      const index = this.listeners.indexOf(callback);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }

  private notifyListeners() {
    this.listeners.forEach(callback => callback([...this.errors]));
  }

  // Helper method to format errors for display
  getDisplayErrors(): string[] {
    const recentErrors = this.getRecentErrors(10); // Last 10 minutes
    return recentErrors.map(error => {
      const time = new Date(error.timestamp).toLocaleTimeString();
      return `[${time}] ${error.source}: ${error.message}`;
    });
  }

  // Check if there are any critical errors
  hasCriticalErrors(): boolean {
    return this.errors.some(error => error.severity === 'critical');
  }

  // Check if there are any recent errors
  hasRecentErrors(minutes: number = 5): boolean {
    return this.getRecentErrors(minutes).length > 0;
  }
}

// Export singleton instance
export const errorTracker = new ErrorTracker();

// Helper function to track common API errors
export const trackAPIError = (message: string, chain?: string) => {
  errorTracker.addAPIError(message, chain);
};

// Helper function to track general errors
export const trackError = (message: string, source: string, severity?: 'warning' | 'error' | 'critical') => {
  errorTracker.addError(message, source, severity);
};

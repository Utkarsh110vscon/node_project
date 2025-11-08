import './enqueueWorker.js';
import './matchWorker.js';

console.log('🔧 All workers started (enqueue + match)');

// keep process alive
process.on('SIGINT', () => {
  console.log('Shutting down workers');
  process.exit(0);
});

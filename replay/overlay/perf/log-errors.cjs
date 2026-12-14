// Loaded into the docmost server (perf/start.sh): docmost logs uncaught errors
// without their message, so this prints them in full to the app's log.
process.on('uncaughtException', (error) => {
  console.error('pairrun overlay: uncaught', error && error.stack ? error.stack : error);
});

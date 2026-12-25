export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    console.log('[North Vibe] Instrumentation system initialized.');
  }
}

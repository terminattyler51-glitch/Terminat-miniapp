// Configuration should be loaded from backend/environment in production
// Never hardcode sensitive tokens in frontend code
const config = {
  // These should be retrieved from a secure backend API
  // For now, showing as placeholders to demonstrate proper structure
  apiToken: null, // Load from backend
  telegramToken: null, // Load from backend
  telegramID: null // Load from backend
};

const timeframeSelect = document.getElementById("timeframe");
timeframeSelect.addEventListener("change", () => {
  const selectedTimeframe = timeframeSelect.value;
  console.log("Timeframe selected: " + selectedTimeframe + " seconds");
  // TODO: WebSocket or fetch with this timeframe for market analysis
});

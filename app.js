// Configuration should be loaded from backend/environment in production
// Never hardcode sensitive tokens in frontend code
// TODO: Implement backend API to retrieve secure configuration

const timeframeSelect = document.getElementById("timeframe");
if (timeframeSelect) {
  timeframeSelect.addEventListener("change", () => {
    const selectedTimeframe = timeframeSelect.value;
    console.log("Timeframe selected: " + selectedTimeframe + " seconds");
    // TODO: WebSocket or fetch with this timeframe for market analysis
  });
}

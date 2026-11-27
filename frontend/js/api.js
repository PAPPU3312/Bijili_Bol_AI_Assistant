async function apiRequest(path, payload) {
  const response = await fetch(`${window.BIJLI_BOL_CONFIG.apiBaseUrl}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "The request could not be completed.");
  }
  return data;
}

window.BijliBolAPI = {
  getBill: (accountNumber) => apiRequest("/api/bill", { account_number: accountNumber }),
  pay: (accountNumber, pin) => apiRequest("/api/pay", { account_number: accountNumber, pin })
};

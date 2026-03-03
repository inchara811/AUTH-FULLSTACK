const API_URL = "http://localhost:5000/api";

// GET Transactions
export async function getTransactions(month) {
  const token = localStorage.getItem("token");

  let url = `${API_URL}/transactions`;

  if (month) {
    url += `?month=${month}`;
  }

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return {
    ok: response.ok,
    data: await response.json()
  };
}

// ADD Transaction
export async function addTransaction(data) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/transactions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });

  return {
    ok: response.ok,
    data: await response.json()
  };
}

// DELETE Transaction
export async function deleteTransaction(id) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/transactions/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.ok;
}


//delete all
export async function deleteAllTransactions() {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/transactions/delete-all`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.ok;
} 

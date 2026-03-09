const tg = window.Telegram.WebApp;

//изучения
// expand() разворачивает WebApp выше по экрану Telegram,
// чтобы интерфейс был удобнее.
tg.expand();

const API_BASE_URL = "http://127.0.0.1:8000/api";

async function loadProfile() {
  try {
    const initData = tg.initData;

    if (!initData) {
      document.getElementById("user-name").textContent = "Нет initData";
      return;
    }

    const response = await fetch(`${API_BASE_URL}/auth/telegram`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ init_data: initData }),
    });

    if (!response.ok) {
      throw new Error("Ошибка авторизации Telegram");
    }

    const data = await response.json();

    const fullName = [
      data.user.first_name || "",
      data.user.last_name || ""
    ].join(" ").trim();

    document.getElementById("user-name").textContent =
      fullName || data.user.username || `ID ${data.user.id}`;

    document.getElementById("balance").textContent =
      `${data.finance.balance} ₽`;

    const list = document.getElementById("transactions");
    list.innerHTML = "";

    for (const tx of data.finance.transactions) {
      const li = document.createElement("li");
      li.textContent = `${tx.title} | ${tx.category} | ${tx.amount} ₽`;
      list.appendChild(li);
    }
  } catch (error) {
    document.getElementById("user-name").textContent = "Ошибка загрузки";
    console.error(error);
  }
}

loadProfile();
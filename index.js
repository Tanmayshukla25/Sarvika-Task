async function getUserInfo() {
  const userIdInput = document.getElementById("userIdInput");
  const errorDiv = document.getElementById("error");
  const userInfoDiv = document.getElementById("userInfo");

  errorDiv.textContent = "";
  userInfoDiv.textContent = "";

  const userId = userIdInput.value.trim();
  if (!userId || isNaN(userId) || Number(userId) < 1 || !Number.isInteger(Number(userId))) {
    errorDiv.textContent = "Please enter a valid positive integer for User ID.";
    return;
  }

  userInfoDiv.textContent = "Loading user data...";

  try {
 const response = await fetch(`https://reqres.in/api/users/${userId}`, {
      method: 'GET',
      headers: {
        "x-api-key": "reqres-free-v1"   
      }
    });
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("User not found.");
      } else {
        throw new Error(`Error fetching user data: ${response.status}`);
      }
    }

    const data = await response.json();
    const user = data.data;

    userInfoDiv.innerHTML = `
      <img src="${user.avatar}" alt="Avatar" width="80" style="border-radius: 50%;">
      <p><strong>Name:</strong> ${user.first_name} ${user.last_name}</p>
      <p><strong>Email:</strong> ${user.email}</p>
    `;
  } catch (error) {
    userInfoDiv.textContent = "";
    errorDiv.textContent = error.message || "An unexpected error occurred.";
  }
}

document.getElementById("userIdInput").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    getUserInfo();
  }
});
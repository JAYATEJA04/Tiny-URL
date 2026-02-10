const loginButton = document.getElementById("login");

const handleLoginOfUser = async () => {
  const usernameContainer = document.getElementById("username").value;
  const passwordContainer = document.getElementById("password").value;

  if (!usernameContainer || !passwordContainer) {
    alert("username or password is missing");
    return;
  }

  const apiEndPoint = "http://127.0.0.1:3000/login";

  const dataPayLoad = {
    email: usernameContainer,
    password: passwordContainer,
  };

  try {
    const response = await fetch(apiEndPoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dataPayLoad),
    });
    console.log("response: ", response);

    if (!response.ok) {
      const responseMessage = await response.text();

      throw new Error(`HTTP error: ${responseMessage}`);
    }

    console.log("response text: ", await response.text());
  } catch (error) {
    console.log(`Error: ${error}`);
  }
};

loginButton.addEventListener("click", handleLoginOfUser);

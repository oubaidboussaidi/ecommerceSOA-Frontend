import { useEffect } from "react";
import authService from "../..";

export default function GoogleLoginButton({ onSuccess }) {
  const handleCallback = async (response) => {
    const idToken = response.credential; // Google ID Token

    try {
      const data = await authService.googleLogin(idToken);

      if (onSuccess) onSuccess(data);
    } catch (err) {
      console.error("Google Login Failed:", err);
      alert("Google login failed");
    }
  };

  useEffect(() => {
    /* global google */
    google.accounts.id.initialize({
      client_id: "889080541274-r737d3bp0s21s9b6qhun7v25f0ngur8j.apps.googleusercontent.com",
      callback: handleCallback,
    });

    google.accounts.id.renderButton(
      document.getElementById("googleButton"),
      {
        theme: "outline",
        size: "large",
        width: "100%",
      }
    );

    google.accounts.id.prompt();
  }, []);

  return <div id="googleButton" style={{ width: "100%" }}></div>;
}

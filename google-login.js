// Breathe & Reflect — Sign in with Google + Drive journal saving
// Paste your OAuth Client ID below (ends with .apps.googleusercontent.com)
const GOOGLE_CLIENT_ID = "265811510977-m0v0ojp05a6i98r7rp35sc47p2j2o7qn.apps.googleusercontent.com";
const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file";
let tokenClient, accessToken = null;

function initGoogleLogin() {
  google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: onSignedIn });
  google.accounts.id.renderButton(document.getElementById("google-signin"),
    { theme: "outline", size: "large", text: "signin_with", shape: "pill" });
  tokenClient = google.accounts.oauth2.initTokenClient({
    client_id: GOOGLE_CLIENT_ID, scope: DRIVE_SCOPE,
    callback: (r) => { accessToken = r.access_token; }
  });
}
function onSignedIn(resp) {
  const user = JSON.parse(atob(resp.credential.split(".")[1]));
  document.getElementById("google-signin").style.display = "none";
  document.getElementById("user-chip").textContent = "Welcome, " + user.given_name + " 🤍";
  tokenClient.requestAccessToken();
}
async function saveJournalToDrive(text) {
  if (!accessToken) { tokenClient.requestAccessToken(); return; }
  const meta = { name: "BreatheReflect-Journal-" + new Date().toISOString().slice(0,10) + ".txt", mimeType: "text/plain" };
  const form = new FormData();
  form.append("metadata", new Blob([JSON.stringify(meta)], { type: "application/json" }));
  form.append("file", new Blob([text], { type: "text/plain" }));
  const r = await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart",
    { method: "POST", headers: { Authorization: "Bearer " + accessToken }, body: form });
  return r.ok;
}
window.addEventListener("load", () => {
  const s = document.createElement("script");
  s.src = "https://accounts.google.com/gsi/client"; s.onload = initGoogleLogin;
  document.head.appendChild(s);
});

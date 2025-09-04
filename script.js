const registrations = [];
const msgElement = document.getElementById("msg");
const bgVideo = document.getElementById("bgVideo");
const speakerBtn = document.getElementById("speakerBtn");

document.getElementById("registrationForm").addEventListener("submit", function(e){
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if(!name || !email || !phone){ showMessage("Please fill all fields", "#ff6b6b"); return; }
  if(!/^\S+@\S+\.\S+$/.test(email)){ showMessage("Invalid email format", "#ff6b6b"); return; }
  if(!/^[0-9]{10}$/.test(phone)){ showMessage("Phone must be 10 digits", "#ff6b6b"); return; }

  registrations.push({name,email,phone});
  showMessage("Registration successful!", "#00ffb3");
  document.getElementById("registrationForm").reset();
});

document.getElementById("downloadBtn").addEventListener("click", function(){
  const password = prompt("Enter organizer password to download registrations:");
  if(password !== "gdg2025"){ alert("Incorrect password!"); return; }
  if(registrations.length===0){ alert("No registrations yet!"); return; }

  let csv = "Name,Email,Phone\n";
  registrations.forEach(r => csv+=`${r.name},${r.email},${r.phone}\n`);
  const blob = new Blob([csv], {type:"text/csv;charset=utf-8;"});
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "registrations.csv";
  link.click();
});

function showMessage(text,color){
  msgElement.style.color=color;
  msgElement.textContent=text;
  msgElement.style.opacity=1;
  setTimeout(()=>msgElement.style.opacity=0,3000);
}

//sound after first click anywhere
document.body.addEventListener("click", () => {
  bgVideo.muted = false;
  bgVideo.play();
  speakerBtn.textContent = "🔊";
}, { once: true });

//mute/unmute
speakerBtn.addEventListener("click", () => {
  bgVideo.muted = !bgVideo.muted;
  speakerBtn.textContent = bgVideo.muted ? "🔇" : "🔊";
});

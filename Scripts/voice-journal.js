// Voice journal recorder — record, listen back, save to Google Drive
let recorder, chunks=[], recordingBlob=null;
async function toggleRecording(){
  const btn=document.getElementById("record-btn"), status=document.getElementById("record-status");
  if(recorder && recorder.state==="recording"){ recorder.stop(); btn.textContent="● Record voice journal"; return; }
  try{
    const stream=await navigator.mediaDevices.getUserMedia({audio:true});
    recorder=new MediaRecorder(stream); chunks=[];
    recorder.ondataavailable=e=>chunks.push(e.data);
    recorder.onstop=()=>{ recordingBlob=new Blob(chunks,{type:recorder.mimeType});
      const url=URL.createObjectURL(recordingBlob);
      const player=document.getElementById("voice-playback"); player.src=url; player.style.display="block";
      document.getElementById("save-voice-btn").style.display="inline-block";
      status.textContent="Recorded 🤍 Listen back, then save.";
      stream.getTracks().forEach(t=>t.stop()); };
    recorder.start(); btn.textContent="■ Stop recording"; status.textContent="Recording... speak freely.";
  }catch(e){ status.textContent="Microphone permission needed to record."; }
}
async function saveVoiceToDrive(){
  const status=document.getElementById("record-status");
  if(!recordingBlob){ status.textContent="Record something first 🤍"; return; }
  if(!accessToken){ tokenClient.requestAccessToken(); status.textContent="Sign in with Google, then save again."; return; }
  status.textContent="Saving to your Drive...";
  const ext=recordingBlob.type.includes("mp4")?"m4a":"webm";
  const meta={name:"BreatheReflect-VoiceJournal-"+new Date().toISOString().slice(0,19).replace(/[:T]/g,"-")+"."+ext,mimeType:recordingBlob.type};
  const form=new FormData();
  form.append("metadata",new Blob([JSON.stringify(meta)],{type:"application/json"}));
  form.append("file",recordingBlob);
  const r=await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart",
    {method:"POST",headers:{Authorization:"Bearer "+accessToken},body:form});
  status.textContent=r.ok?"Saved to your Drive 🤍":"Save failed — try again.";
}

// Voice-to-text into the journal box
let recognition=null, dictating=false;
function toggleDictation(){
  const btn=document.getElementById("mic-btn"), status=document.getElementById("record-status");
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){ status.textContent="Voice-to-text needs Chrome or Safari."; return; }
  if(dictating){ recognition.stop(); return; }
  recognition=new SR(); recognition.continuous=true; recognition.interimResults=true; recognition.lang="en-US";
  const box=document.getElementById("journal-text"); const base=box.value?box.value.trim()+" ":"";
  recognition.onresult=e=>{ let final="",interim="";
    for(const r of e.results){ if(r.isFinal) final+=r[0].transcript; else interim+=r[0].transcript; }
    box.value=base+final+interim; };
  recognition.onstart=()=>{ dictating=true; btn.textContent="■ Stop dictating"; status.textContent="Listening... speak, it types for you."; };
  recognition.onend=()=>{ dictating=false; btn.textContent="🎙 Voice to text"; status.textContent="Done 🤍 Edit, then save."; };
  recognition.onerror=()=>{ dictating=false; btn.textContent="🎙 Voice to text"; status.textContent="Mic permission needed for voice-to-text."; };
  recognition.start();
}

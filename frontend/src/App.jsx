import { useState } from "react";
import axios from "axios";
import {
  StreamVideo,
  StreamCall,
  CallControls,
  SpeakerLayout,
  StreamTheme,
} from "@stream-io/video-react-sdk";

import "@stream-io/video-react-sdk/dist/css/styles.css";

const BACKEND_URL = "http://127.0.0.1:8000";

function App() {
  const [file, setFile] = useState(null);
  const [callData, setCallData] = useState(null);
  const [client, setClient] = useState(null);
  const [call, setCall] = useState(null);
  const [loading, setLoading] = useState(false);

  // 📄 upload resume
  const uploadResume = async () => {
    if (!file) {
      alert("Upload a resume first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);

    try {
      const res = await axios.post(`${BACKEND_URL}/upload`, formData);

      alert("✅ Resume uploaded & questions generated");

      console.log(res.data);
    } catch (err) {
      console.error(err);
      alert("❌ Upload failed");
    }

    setLoading(false);
  };

  // 🎥 join stream call
  const joinCall = async () => {
    setLoading(true);

    try {
      const res = await axios.get(`${BACKEND_URL}/get-call-token`);

      const { apiKey, token, callId, userId } = res.data;

      const { StreamVideoClient } = await import("@stream-io/video-react-sdk");

      const videoClient = new StreamVideoClient({
        apiKey,
        user: { id: userId },
        token,
      });

      const callInstance = videoClient.call("default", callId);

      await callInstance.join({ create: true });

      setClient(videoClient);
      setCall(callInstance);
      setCallData(res.data);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to join call");
    }

    setLoading(false);
  };

  // 🎬 Leave call
  const leaveCall = async () => {
    if (call) {
      await call.leave();
      setCall(null);
      setClient(null);
    }
  };

  // 🎤 Ask AI next question
  const nextQuestion = async () => {
    await axios.post(`${BACKEND_URL}/next-question`);
  };

  // 🏁 End interview
  const endInterview = async () => {
    await axios.post(`${BACKEND_URL}/end-interview`);
    leaveCall();
  };

  // ================= UI =================

  if (call && client) {
    return (
      <StreamVideo client={client}>
        <StreamTheme>
          <StreamCall call={call}>
            <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
              <SpeakerLayout />

              <CallControls onLeave={leaveCall} />

              <div style={{ padding: 10, display: "flex", gap: 10, justifyContent: "center" }}>
                <button onClick={nextQuestion}>Next Question</button>
                <button onClick={endInterview}>End Interview</button>
              </div>
            </div>
          </StreamCall>
        </StreamTheme>
      </StreamVideo>
    );
  }

  // 🧾 Upload UI
  return (
    <div style={{ padding: 40, textAlign: "center" }}>
      <h1>🎤 AI Interview Vision Agent</h1>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br /><br />

      <button onClick={uploadResume} disabled={loading}>
        Upload Resume
      </button>

      <br /><br />

      <button onClick={joinCall} disabled={loading}>
        Join Interview Call
      </button>
    </div>
  );
}

export default App;

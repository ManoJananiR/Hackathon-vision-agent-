import { useEffect, useState } from "react";
import {
  StreamVideoClient,
  StreamCall,
  CallControls,
  SpeakerLayout,
} from "@stream-io/video-react-sdk";
import "@stream-io/video-react-sdk/dist/css/styles.css";

const apiKey = import.meta.env.VITE_STREAM_API_KEY;

export default function Interview() {
  const [client, setClient] = useState(null);
  const [call, setCall] = useState(null);

  useEffect(() => {
    const init = async () => {
      try {
        // ⚠️ Replace with your backend token API
        const res = await fetch("http://localhost:8000/token");
        const data = await res.json();

        const user = {
          id: data.user_id,
          name: "Candidate",
        };

        const videoClient = new StreamVideoClient({
          apiKey,
          user,
          token: data.token,
        });

        const callInstance = videoClient.call("default", "interview-room");

        await callInstance.join({ create: true });

        setClient(videoClient);
        setCall(callInstance);
      } catch (err) {
        console.error("Error joining call:", err);
      }
    };

    init();

    return () => {
      call?.leave();
      client?.disconnectUser();
    };
  }, []);

  if (!call) return <div>Joining interview...</div>;

  return (
    <StreamCall call={call}>
      <SpeakerLayout />
      <CallControls />
    </StreamCall>
  );
}

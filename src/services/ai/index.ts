import { mockSendMessage, mockStreamMessage } from "@/services/api/mockBackend";
import store from "@/store";
import { addMessage, setStreaming, setError } from "@/store/slices/chatSlice";

export async function sendChatMessage(text: string) {
  store.dispatch(
    addMessage({
      id: `u-${Date.now()}`,
      text,
      sender: "user",
      timestamp: Date.now(),
    })
  );
  store.dispatch(setStreaming(true));

  try {
    const res = await mockSendMessage(text);
    store.dispatch(
      addMessage({
        id: res.id,
        text: res.text,
        sender: "ai",
        timestamp: res.timestamp,
      })
    );
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "AI error";
    store.dispatch(setError(msg));
  } finally {
    store.dispatch(setStreaming(false));
  }
}

export async function streamChatMessage(
  text: string,
  onChunk: (chunk: string) => void
) {
  store.dispatch(setStreaming(true));
  try {
    await mockStreamMessage(text, onChunk);
  } finally {
    store.dispatch(setStreaming(false));
  }
}

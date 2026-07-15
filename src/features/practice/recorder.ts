export type RecorderState = "idle" | "requesting" | "recording" | "review" | "error";
export const MAX_RECORDING_SECONDS = 60;
export const supportedMimeType = () =>
  ["audio/webm;codecs=opus", "audio/mp4", "audio/webm"].find((type) =>
    MediaRecorder.isTypeSupported(type),
  ) ?? "";
export const canRecord = () =>
  typeof MediaRecorder !== "undefined" && !!navigator.mediaDevices?.getUserMedia;

export class VoiceRecorder {
  private recorder: MediaRecorder | null = null;
  private stream: MediaStream | null = null;
  private chunks: Blob[] = [];

  async start(onStop: (blob: Blob) => void) {
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mimeType = supportedMimeType();
    this.recorder = new MediaRecorder(this.stream, mimeType ? { mimeType } : undefined);
    this.chunks = [];
    this.recorder.ondataavailable = ({ data }) => {
      if (data.size) this.chunks.push(data);
    };
    this.recorder.onstop = () => {
      onStop(new Blob(this.chunks, { type: this.recorder?.mimeType || "audio/webm" }));
      this.cleanup();
    };
    this.recorder.start();
  }

  stop() {
    if (this.recorder?.state === "recording") this.recorder.stop();
  }
  cancel() {
    if (this.recorder) this.recorder.onstop = null;
    if (this.recorder?.state === "recording") this.recorder.stop();
    this.cleanup();
  }
  private cleanup() {
    this.stream?.getTracks().forEach((track) => track.stop());
    this.stream = null;
    this.recorder = null;
  }
}

// Generate mono 40 ms packets on the audio thread. The main thread gates push-to-talk.
class Capture extends AudioWorkletProcessor {
  constructor() {
    super();
    this.offset = 0;
    this.sum = 0;
    this.samples = 0;
    this.i = 0;
    this.data = new Int16Array(640);
  }
  process(inputs) {
    const channel = inputs[0]?.[0];
    if (channel)
      for (const value of channel) {
        this.offset += 16000;
        this.sum += value;
        this.samples++;
        if (this.offset < sampleRate) continue;
        this.offset -= sampleRate;
        this.data[this.i++] = 32767 * Math.min(1, Math.max(-1, this.sum / this.samples));
        this.sum = 0;
        this.samples = 0;
        if (this.i === 640) {
          this.port.postMessage(this.data.buffer, [this.data.buffer]);
          this.data = new Int16Array(640);
          this.i = 0;
        }
      }
    return true;
  }
}
registerProcessor('sears-mic', Capture);

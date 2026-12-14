import { backendAvailable, speakText, stopSpeaking } from './mailBackend';

/** Sintesi vocale: di sistema nell'app, del browser nell'anteprima. */
export async function speak(text: string) {
  if (backendAvailable()) return speakText(text);
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'it-IT';
  window.speechSynthesis.speak(utterance);
}

export async function stop() {
  if (backendAvailable()) return stopSpeaking();
  window.speechSynthesis.cancel();
}

# Trascrive una voce a pezzi tra le pause, per allineare le scene. Uso: python3 trascrivi.py voce.mp3
# Serve il modello Whisper small di sherpa-onnx (vedi SKILL.md, passo 4).
import sys, subprocess, wave, re, numpy as np, sherpa_onnx
src = sys.argv[1]; d = sys.argv[2] if len(sys.argv) > 2 else 'sherpa-onnx-whisper-small/'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-ar', '16000', '-ac', '1', '/tmp/_v.wav'], check=True)
sil = subprocess.run(['ffmpeg', '-hide_banner', '-i', src, '-af', 'silencedetect=n=-38dB:d=0.25', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([0-9.]+)', sil)]; en = [float(x) for x in re.findall(r'silence_end: ([0-9.]+)', sil)]
w = wave.open('/tmp/_v.wav'); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768; dur = len(a) / 16000
cuts = [0] + [(s + e) / 2 for s, e in zip(st, en)] + [dur]
r = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d + 'small-encoder.int8.onnx', decoder=d + 'small-decoder.int8.onnx', tokens=d + 'small-tokens.txt', language='it', task='transcribe', num_threads=2)
print('pause (inizio-fine):', ' '.join(f'{s:.2f}-{e:.2f}' for s, e in zip(st, en)))
for s, e in zip(cuts, cuts[1:]):
    if e - s < 0.3: continue
    x = r.create_stream(); x.accept_waveform(16000, a[int(s * 16000):int(e * 16000)]); r.decode_stream(x); print(f'{s:6.2f}-{e:6.2f}  {x.result.text}')

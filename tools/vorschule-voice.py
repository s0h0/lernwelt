"""Build the offline German voice bank using Python 3.12, piper-tts 1.3 and the Thorsten medium model."""
import audioop
import json
from pathlib import Path
import subprocess
import sys
import hashlib

import numpy as np
from piper import PiperVoice, SynthesisConfig
import onnxruntime as rt

base = Path(__file__).resolve().parents[1]
coach = "--coach" in sys.argv
chess = coach or "--schach" in sys.argv
output = "coach" if coach else "stimme"
folder = base / "modules/vorschule" / ("schachabenteuer" if chess else "entdeckerreise")
sentences = json.loads(subprocess.check_output(["node",base / "tools" / ("schach-coach.mjs" if coach else "schach-voice.mjs" if chess else "vorschule-voice.mjs")]))
model = Path(sys.argv[1])
cache = model.parent / 'clips'
cache.mkdir(exist_ok=True)
voice = PiperVoice.load(model)
options = rt.SessionOptions()
options.intra_op_num_threads = 2
voice.session = rt.InferenceSession(str(model),options,providers=['CPUExecutionProvider'])
atlas = {}
with (folder / f"{output}.ulaw").open("wb") as out:
    for key, prompt in sentences.items():
        # Render the two real words separately. Keep the pause independent of TTS punctuation.
        pair = isinstance(prompt, list)
        phrases = [word + "." for word in prompt] if pair else [prompt]
        speed = 1.35 if pair else 1.13
        gap = 0.4 if pair else 4500 / (2 * 22050)
        cache_key = json.dumps([phrases, speed, gap]) if pair else prompt
        dest = cache / hashlib.sha256(cache_key.encode()).hexdigest()
        if not dest.exists():
            config = SynthesisConfig(length_scale=speed, noise_scale=.45, noise_w_scale=.28)
            chunks = [c.audio_int16_bytes for text in phrases for c in voice.synthesize(text,syn_config=config)]
            data = bytes(round(gap * 22050) * 2).join(chunks)
            if not data:
                raise RuntimeError(key)
            samples = np.frombuffer(data,dtype='<i2')
            active = np.where(np.abs(samples)>300)[0]
            samples = samples[max(0,active[0]-1400):active[-1]+2300]
            pcm = audioop.ratecv(samples.tobytes(),2,1,22050,16000,None)[0]
            dest.write_bytes(audioop.lin2ulaw(pcm,2))
        clip = dest.read_bytes()
        atlas[key] = [out.tell(),len(clip)]
        out.write(clip)
print(len(atlas),'clips')
(folder / f'{output}.mjs').write_text('export default ' + json.dumps(atlas, ensure_ascii=False, indent=1) + ';\n')

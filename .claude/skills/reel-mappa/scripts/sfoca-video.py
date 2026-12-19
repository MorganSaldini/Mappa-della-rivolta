import cv2, sys, numpy as np
src, out = sys.argv[1], sys.argv[2]
import os; M = os.environ.get('YUNET', 'strumenti/social/yunet.onnx')
cap = cv2.VideoCapture(src)
fps = 30; W, H = 1080, 1920
vw = cv2.VideoWriter(out, cv2.VideoWriter_fourcc(*'mp4v'), fps, (W, H))
det = None; mem = []
srcfps = cap.get(cv2.CAP_PROP_FPS) or 30; step = srcfps / fps; acc = 0.0; idx = 0
while True:
    ok, fr = cap.read()
    if not ok: break
    idx += 1
    if idx < acc: continue
    acc += step
    h, w = fr.shape[:2]
    # ritaglio verticale 9:16 e scala
    if w / h > W / H:
        nw = int(h * W / H); x0 = (w - nw) // 2; fr = fr[:, x0:x0 + nw]
    else:
        nh = int(w * H / W); y0 = (h - nh) // 2; fr = fr[y0:y0 + nh]
    fr = cv2.resize(fr, (W, H), interpolation=cv2.INTER_AREA)
    sm = cv2.resize(fr, (540, 960))
    if det is None: det = cv2.FaceDetectorYN.create(M, '', (540, 960), 0.5, 0.3, 5000)
    _, fs = det.detect(sm)
    boxes = []
    for r in (fs if fs is not None else []):
        x, y, bw, bh = [int(v * 2) for v in r[:4]]
        if bw > 0.25 * W: continue
        boxes.append((x, y, bw, bh))
    mem = [(b, 6) for b in boxes] + [(b, k - 1) for b, k in mem if k > 1]
    for (x, y, bw, bh), _ in mem:
        x0, y0 = max(0, x - bw // 3), max(0, y - bh // 3); x1, y1 = min(W, x + bw * 4 // 3), min(H, y + bh * 4 // 3)
        if x1 <= x0 or y1 <= y0: continue
        roi = fr[y0:y1, x0:x1]; s = cv2.resize(roi, (max(1, (x1 - x0) // 12), max(1, (y1 - y0) // 12)))
        fr[y0:y1, x0:x1] = cv2.GaussianBlur(cv2.resize(s, (x1 - x0, y1 - y0), interpolation=cv2.INTER_LINEAR), (0, 0), 6)
    vw.write(fr)
vw.release(); print('ok', out)

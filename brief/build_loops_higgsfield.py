"""Higgsfield(Kling 3.0 std) 5초 클립 → 10초 배경 루프.
사용: python3 build_loops_higgsfield.py <raw_dir>
raw_dir 안에 bg-cover.mp4 … bg-clear.mp4 (Higgsfield 원본)가 있어야 해요.
시작·끝 프레임을 같은 그림으로 생성했으므로 2회 반복으로 이음매 없는 10초 루프가 돼요.
기존 ffmpeg 확대 루프는 assets/video/_ffmpeg_fallback/ 으로 옮겨 둡니다.
"""
import json, pathlib, shutil, subprocess, sys

base = pathlib.Path(__file__).resolve().parents[1]
raw = pathlib.Path(sys.argv[1]).resolve()
vid = base / 'assets/video'
backup = vid / '_ffmpeg_fallback'
backup.mkdir(exist_ok=True)
names = ['bg-cover', 'bg-stage1', 'bg-stage2', 'bg-stage3', 'bg-ending', 'bg-clear']

for n in names:
    src = raw / f'{n}.mp4'
    out = vid / f'{n}.mp4'
    for ext in ('.mp4', '.jpg'):
        f = vid / f'{n}{ext}'
        if f.exists() and not (backup / f.name).exists():
            shutil.copy2(f, backup / f.name)
    vf = ('scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,'
          'fps=30,setsar=1,loop=loop=1:size=300:start=0,trim=duration=10,setpts=N/30/TB')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(src), '-vf', vf, '-an',
                    '-c:v', 'libx264', '-crf', '26', '-preset', 'slow', '-pix_fmt', 'yuv420p',
                    '-movflags', '+faststart', str(out)], check=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(out), '-frames:v', '1', '-q:v', '2',
                    str(out.with_suffix('.jpg'))], check=True)
    meta = json.loads(subprocess.check_output(
        ['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(out)]))
    s = meta['streams']
    assert len(s) == 1 and s[0]['width'] == 1280 and s[0]['height'] == 720, n
    assert abs(float(meta['format']['duration']) - 10) < 0.1, n
    assert out.stat().st_size < 3_000_000, n
    print(n, out.stat().st_size, meta['format']['duration'])

import pathlib,subprocess,concurrent.futures,json
b=pathlib.Path(__file__).resolve().parents[1]
pairs=[('bg-cover','cover'),('bg-stage1','lens'),('bg-stage2','prd-blueprint'),('bg-stage3','vibe-loop'),('bg-ending','domain-ladder'),('bg-clear','stage-clear')]
def build(pair):
 n,s=pair;out=b/'assets/video'/f'{n}.mp4'
 vf="scale=3840:2160,zoompan=z='1+0.03*(1-cos(2*PI*on/299))':x='(iw-iw/zoom)*(0.5+0.1*sin(2*PI*on/299))':y='(ih-ih/zoom)/2':d=300:s=1280x720:fps=30,setsar=1"
 subprocess.run(['ffmpeg','-y','-v','error','-i',str(b/'assets/img/_src'/f'{s}.png'),'-vf',vf,'-frames:v','300','-an','-c:v','libx264','-crf','26','-preset','slow','-pix_fmt','yuv420p','-threads','2','-movflags','+faststart',str(out)],check=True)
 subprocess.run(['ffmpeg','-y','-v','error','-i',str(out),'-frames:v','1','-q:v','2',str(out.with_suffix('.jpg'))],check=True)
 meta=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(out)]));assert len(meta['streams'])==1 and meta['streams'][0]['width']==1280 and meta['streams'][0]['height']==720 and float(meta['format']['duration'])==10 and out.stat().st_size<3000000
 print(n,out.stat().st_size,flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:list(pool.map(build,pairs))

"""Render the separately authored presenter manuscript; never touches the deck notes."""
from pathlib import Path
import re,html,subprocess,tempfile,json,sys,shutil
ROOT=Path(__file__).resolve().parent.parent
source=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else ROOT/'발표대본_발표용.md'
pdf=Path(sys.argv[2]).resolve() if len(sys.argv)>2 else ROOT/'발표대본_발표용.pdf'
out=ROOT/'brief/motion_check/v8_pdf';out.mkdir(parents=True,exist_ok=True)
def inline(s):
 s=html.escape(s)
 s=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',s)
 s=re.sub(r'\[→([^\]]+)\]',r'<span class="cue">→\1</span>',s)
 return s

def blocks(text):
 pieces=[];lines=text.strip().splitlines();i=0
 while i<len(lines):
  x=lines[i].strip()
  if not x:i+=1;continue
  if x.startswith('|'):
   rows=[]
   while i<len(lines) and lines[i].strip().startswith('|'):
    cells=[c.strip() for c in lines[i].strip().strip('|').split('|')]
    if not all(re.fullmatch(r':?-+:?',c.replace(' ','')) for c in cells):rows.append(cells)
    i+=1
   pieces.append('<table>'+''.join('<tr>'+''.join(f'<{"th" if k==0 else "td"}>{inline(c)}</{"th" if k==0 else "td"}>' for c in row)+'</tr>' for k,row in enumerate(rows))+'</table>');continue
  if re.fullmatch(r'\*\*.+\*\*',x):pieces.append('<h4>'+inline(x[2:-2])+'</h4>');i+=1;continue
  para=[x];i+=1
  while i<len(lines) and lines[i].strip() and not lines[i].startswith('|') and not re.fullmatch(r'\*\*.+\*\*',lines[i].strip()):para.append(lines[i].strip());i+=1
  v=' '.join(para);cl=''
  if v.startswith('(웃음 포인트)'):cl='joke'
  elif v.startswith('(안 터지면:'):cl='fallback'
  elif v.startswith('애드리브 '):cl='adlib'
  elif v.startswith('시연 지연 멘트 '):cl='adlib'
  elif v.startswith('질문:'):cl='question'
  elif v.startswith('예상 반응과 받는 말:'):cl='response'
  elif re.match(r'^\d+(\.\d+)?분 · 누적 ',v):cl='time'
  elif v.startswith('설명과 질문 약'):cl='timing'
  pieces.append(f'<p class="{cl}">{inline(v)}</p>')
 return ''.join(pieces)
text=source.read_text();starts=list(re.finditer(r'^(## (\d)차시[^\n]*|### (\d+)\. ([^\n]+))$',text,re.M));pages=[]
preamble=text[:starts[0].start()];preamble=re.sub(r'^# .+\n','',preamble)
for j,m in enumerate(starts):
 body=text[m.end():starts[j+1].start() if j+1<len(starts) else len(text)]
 if m[2]:
  title=m[1][3:];content=('<p class="eyebrow">김형훈 · 수도여자고등학교</p><h1>'+inline(title)+'</h1>'+blocks(body)+(blocks(preamble) if m[2]=='1' else '<p class="guide">소리 내어 읽는 문장과 조작·대기 메모를 구분해 사용하세요. 웃음이 없으면 대체 문장으로 짧게 이어 갑니다.</p>'));cl='session'
 else:
  no=int(m[3]);content=f'<div class="slide-header"><b>{no:02d}</b><h2>{inline(m[4])}</h2></div>'+blocks(body);cl='slide demo' if no in [46,77] else 'slide'
 pages.append(f'<section class="print-page {cl}">{content}</section>')
font=(ROOT/'assets/fonts').as_uri()
css=f'''@font-face{{font-family:Paperlogy;src:url("{font}/Paperlogy-4Regular.woff2");font-weight:400}}@font-face{{font-family:Paperlogy;src:url("{font}/Paperlogy-7Bold.woff2");font-weight:700}}@font-face{{font-family:Paperlogy;src:url("{font}/Paperlogy-9Black.woff2");font-weight:900}}'''+'''
@page{size:A4;margin:15mm 16mm 16mm;@bottom-right{content:counter(page);font:9pt Paperlogy;color:#5B6B69}}
*{box-sizing:border-box}body{margin:0;font-family:Paperlogy,sans-serif;font-size:11pt;line-height:1.65;color:#132322;word-break:keep-all;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.print-page{break-before:page}.print-page:first-child{break-before:auto}h1{font-size:27pt;line-height:1.3;color:#0F5C5A;margin:15mm 0 9mm}h2{font-size:17pt;line-height:1.35;margin:0}h4{font-size:10pt;line-height:1.3;color:#0F5C5A;margin:5mm 0 2mm;break-after:avoid}p{margin:0 0 3.5mm;orphans:3;widows:3}.slide-header{display:flex;gap:5mm;align-items:center;border-bottom:2pt solid #0F5C5A;padding-bottom:4mm;margin-bottom:3mm;break-after:avoid}.slide-header>b{font-size:29pt;font-weight:900;line-height:1;color:#F0654A;flex-shrink:0}.time{font-size:9pt;color:#5B6B69;padding-bottom:1.5mm}.cue{display:inline;font-size:9.5pt;font-weight:700;color:#0F5C5A;background:#D7E9E4;padding:1pt 2pt}.question{border-left:2.5pt solid #E2B43F;padding:2mm 3mm;background:#FFFCF5}.response{font-size:10pt;color:#344D49}.joke{border-left:2.5pt solid #F0654A;padding:2mm 3mm;background:#FFF1EB;break-inside:avoid}.fallback{font-size:9.7pt;color:#5B6B69;break-inside:avoid}.adlib{font-size:9.1pt;line-height:1.45;color:#526b65;margin-bottom:2mm}.demo .adlib{font-size:8.9pt}.timing{font-size:9pt;color:#5B6B69;border-top:1px solid #D7E9E4;padding-top:2mm}.demo{font-size:10.4pt;line-height:1.55}.demo h4{margin-top:3.6mm}.demo p{margin-bottom:2.4mm}.demo .response{font-size:9.6pt}table{width:100%;border-collapse:collapse;font-size:10pt;margin:5mm 0 9mm}th{text-align:left;background:#D7E9E4}td,th{padding:2.3mm;border-bottom:1px solid #d4dcd8}tr{break-inside:avoid}.session{font-size:10.5pt}.session .eyebrow{color:#F0654A;font-size:12pt;font-weight:700}.guide{margin-top:12mm;color:#5B6B69}strong{font-weight:700}
'''
htmlfile=out/'manuscript.html';htmlfile.write_text('<!doctype html><html lang="ko"><meta charset="utf-8"><title>요즘 바이브코딩 · 발표용 대본</title><style>'+css+'</style><body>'+''.join(pages)+'</body></html>')
# Local Chrome only; renderer waits for fonts before page printing.
chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
profile=tempfile.mkdtemp(prefix='v8-pdf-')
args=[chrome,'--headless=new',f'--user-data-dir={profile}','--no-pdf-header-footer','--allow-file-access-from-files','--run-all-compositor-stages-before-draw','--virtual-time-budget=5000',f'--print-to-pdf={pdf}',htmlfile.as_uri()]
r=subprocess.run(args,capture_output=True,text=True,timeout=90);(out/'chrome_print.log').write_text(r.stdout+r.stderr)
shutil.rmtree(profile,ignore_errors=True)
if r.returncode:raise SystemExit(r.returncode)
print('printed',len(pages),'sections')

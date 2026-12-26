import sys,subprocess,json; sys.path.insert(0,'/tmp'); sys.path.insert(0,'.')
import numpy as np
from recut import lines_of,find
def shot(path,t,W=90,H=160):
    s=max(0,round(t*30)-6)
    r=subprocess.run(["ffmpeg","-v","error","-ss",f"{s/30-0.001 if s else 0}","-i",path,"-frames:v","14","-vf",f"scale={W}:{H},format=gray","-f","rawvideo","-"],capture_output=True,check=True).stdout
    F=np.frombuffer(r,np.uint8).reshape(-1,H,W).astype(int); d=np.abs(np.diff(F[:, :100],axis=0)).mean((1,2)); k=int(d.argmax())
    return s+k+1,float(d.max()),float(np.median(d))
def cut(n,src,dst):
    L,d=lines_of(n); i=find(L); f1,m1,q1=shot(src,L[i][1]); f2,m2,q2=shot(src,L[i+1][1]); a,b=f1/30,f2/30
    fc=(f"[0:v]split[x][y];[x]trim=end_frame={f1},setpts=PTS-STARTPTS[v1];[y]trim=start_frame={f2},setpts=PTS-STARTPTS[v2];[v1][v2]concat=n=2:v=1[v];"
        f"[0:a]asplit[p][q];[p]atrim=end={a},asetpts=PTS-STARTPTS,afade=t=out:st={a-.05:.3f}:d=0.05[a1];[q]atrim=start={b},asetpts=PTS-STARTPTS,afade=t=in:d=0.05[a2];[a1][a2]concat=n=2:v=0:a=1[a]")
    subprocess.run(["ffmpeg","-v","error","-y","-i",src,"-filter_complex",fc,"-map","[v]","-map","[a]","-r","30","-c:v","libx264","-crf","19","-preset","fast","-pix_fmt","yuv420p","-c:a","aac","-b:a","192k","-movflags","+faststart",dst],check=True)
    return dict(n=n,want=(round(L[i][1],2),round(L[i+1][1],2)),got=(round(a,2),round(b,2)),jump=(round(m1,1),round(q1,1),round(m2,1),round(q2,1)),end_prev=round(L[i-1][2],2),start_next=round(L[i+1][1]+.12,2),cutline=L[i][0])
if __name__=="__main__": print(cut(int(sys.argv[1]),sys.argv[2],sys.argv[3]))

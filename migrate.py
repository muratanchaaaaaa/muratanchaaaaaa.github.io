from pathlib import Path
import tkinter as tk
from tkinter import filedialog, messagebox
import hashlib, json, shutil, datetime
here=Path(__file__).resolve().parent
root=tk.Tk();root.withdraw()
chosen=filedialog.askdirectory(title="Select your ORIGINAL site folder (contains index.html)")
if not chosen: raise SystemExit
p=Path(chosen).resolve(); src=here/'organized-site'; manifest=json.loads((here/'migration-manifest.json').read_text(encoding='utf-8'))
if p==src.resolve() or not (p/'index.html').is_file(): messagebox.showerror('SPARKS','Select the original site folder.');raise SystemExit
sha=lambda f:hashlib.sha256(f.read_bytes()).hexdigest()
changes=manifest['changes']; errors=[]
for old,new,h in changes:
 a=p/old; b=p/new
 if not a.is_file() or sha(a)!=h: errors.append(old+' : changed or missing')
 if old!=new and b.exists():errors.append(new+' : destination exists')
 if not (src/new).is_file() or sha(src/new)!=manifest['new_hashes'][new]:errors.append(new+' : package damaged')
if errors:messagebox.showerror('SPARKS','No changes made.\n'+'\n'.join(errors));raise SystemExit
if not messagebox.askyesno('SPARKS','Back up and reorganize this folder?\n'+str(p)):raise SystemExit
backup=p.parent/(p.name+'_before_organize_'+datetime.datetime.now().strftime('%Y%m%d_%H%M%S'))
shutil.copytree(p,backup,ignore=shutil.ignore_patterns('.git'))
try:
 for old,new,h in changes:
  a=p/old;b=p/new;b.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(src/new,b)
  if a!=b:a.unlink()
 for d in [p/'便利ツールたち']:
  if d.is_dir() and not any(d.iterdir()):d.rmdir()
except Exception as e:
 for old,new,h in reversed(changes):
  a=p/old;b=p/new
  if old!=new and b.is_file():b.unlink()
  a.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(backup/old,a)
 messagebox.showerror('SPARKS','Restored original files.\n'+str(e));raise
messagebox.showinfo('SPARKS','Complete. Git history preserved.\nBackup: '+str(backup))

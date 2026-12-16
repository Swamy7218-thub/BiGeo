import sys, subprocess, shutil, json, os
from openpyxl import load_workbook
SOFF='/root/.claude/skills/synced/ffe78ac2-fc68-4178-843f-ecb449f91188_942059da-29fa-47e4-8c42-1ae01bb82acf/pptx/scripts/office/soffice.py'
src='out/06_Financial_Model.xlsx'
res={}
for design in (1,2):
  for scen in (1,2,3):
    wb=load_workbook(src); wb['Assumptions']['C3']=scen; wb['Assumptions']['C4']=design
    tmp=f'tmp/d{design}s{scen}.xlsx'; os.makedirs('tmp',exist_ok=True); os.makedirs('tmp/r',exist_ok=True); wb.save(tmp)
    subprocess.run(['timeout','120','python',SOFF,'--headless','--convert-to','xlsx','--outdir','tmp/r',tmp],capture_output=True)
    v=load_workbook('tmp/r/'+os.path.basename(tmp),data_only=True)
    d={}
    for sh in ['Operations','UnitEconomics','Sensitivity','Capital','FiveYear','Milestones']:
      ws=v[sh]; d[sh]={}
      for row in ws.iter_rows(min_row=4):
        lab=row[0].value
        if lab is None: continue
        d[sh][str(lab).strip()]=[c.value for c in row[1:]]
    errs=[(ws.title,c.coordinate) for ws in v.worksheets for r in ws.iter_rows() for c in r if isinstance(c.value,str) and c.value.startswith('#')]
    d['errors']=errs
    res[f'd{design}s{scen}']=d
json.dump(res,open('model_values.json','w'),default=str,indent=0)
for k,d in res.items():
  o=d['Operations']; f=d['FiveYear']
  print(k,'errs',d['errors'][:3])
  print('  EBITDA/mo',[round(x) for x in o['EBITDA per month'][1:8]])
  print('  BE kg',[ (round(x) if isinstance(x,(int,float)) else x) for x in o['Break-even kg/day with this vehicle & overhead'][1:8]])
  print('  5y rev',[round(x/1e7,2) for x in f['Total revenue'][1:6]],'NP',[round(x/1e5,1) for x in f['Net profit before tax'][1:6]],'cum',[round(x/1e5,1) for x in f['Cumulative cash need (losses + WC)'][1:6]])
s=res['d2s2']['Sensitivity']
for k,v in s.items(): print(k, v[6:8])

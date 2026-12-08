import hashlib,json,subprocess,urllib.request
pin="d4b263e6bcf15c8686a10246fb8ef3e392c2b04a"
name="triage.jsonl.zst"
raw=urllib.request.urlopen(f"https://raw.githubusercontent.com/lexifina/lean-us-law/{pin}/data/verify/{name}",timeout=90).read()
assert hashlib.sha256(raw).hexdigest()=="e7d49b4357796d4f3fa18a5685b6ccacf993986f1abfa0e0f6ef4945ee1c6f50"
for n,line in enumerate(subprocess.run(["zstd","-dc"],input=raw,stdout=subprocess.PIPE,check=True).stdout.splitlines(),1):
    j=json.loads(line)
    if j.get("why")=="Unclosed parenthesis (balance 1) in paragraph (m) text." or (j.get("key",[None,None])[1:2]==["unbalanced-parens"] and "/us/cfr/t50/s17.84" in line.decode()):
        print("CANDIDATE",n,json.dumps(j,ensure_ascii=False),flush=True)

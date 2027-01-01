# Run this after any change to index.html:  python3 fingerprint.py
# Isai only runs the script named by its fingerprint. This writes the new one.
import base64, hashlib, re

page = open('index.html', encoding='utf-8', newline='').read()
code = page[page.rindex('<script>') + 8:page.rindex('</script>')]
mark = 'sha256-' + base64.b64encode(hashlib.sha256(code.replace('\r\n', '\n').encode()).digest()).decode()
new, n = re.subn(r"script-src '[^']*'", lambda m: f"script-src '{mark}'", page, count=1)
if not n:
    raise SystemExit('No script-src found in index.html')
open('index.html', 'w', encoding='utf-8', newline='').write(new)
print('Done' if new != page else 'Already up to date')

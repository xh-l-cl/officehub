import paramiko, sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')
c = paramiko.SSHClient()
c.set_missing_host_key_policy(paramiko.AutoAddPolicy())
c.connect('47.95.208.16', username='Administrator', password='Abc123456!', timeout=15, look_for_keys=False, allow_agent=False)

def run(cmd):
    i, o, e = c.exec_command(cmd)
    out = o.read().decode(errors='replace') + e.read().decode(errors='replace')
    print(out[:3000])
    return out

# Check PrismaClient constructor
run('powershell -Command "Get-Content C:/opt/app/src/generated/prisma/index.d.ts | Select-String -Pattern constructor -Context 0,20 | Select-Object -First 3"')

print("\n=== Adapter types ===")
run('powershell -Command "Get-Content C:/opt/app/src/generated/prisma/index.d.ts | Select-String -Pattern SqlDriverAdapter -Context 1,3 | Select-Object -First 10"')

c.close()

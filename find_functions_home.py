
file_path = r'c:\Files\Project\gowtham\Franchify\src\pages\Home.jsx'

with open(file_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if line.strip().startswith('function '):
        print(f"{i+1}: {line.strip()}")
    if line.strip().startswith('const ') and (' = (' in line or ' = ()' in line) and '=>' in line:
         # arrow functions
         print(f"{i+1}: {line.strip()}")
    if line.strip().startswith('const ') and ' = function' in line:
         print(f"{i+1}: {line.strip()}")
    if 'export default function' in line:
         print(f"{i+1}: {line.strip()}")

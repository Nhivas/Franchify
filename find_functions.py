
file_path = r'c:\Files\Project\gowtham\Franchify\src\pages\Signup.jsx'

with open(file_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if line.strip().startswith('function '):
        print(f"{i+1}: {line.strip()}")
    if line.strip().startswith('const ') and ' = (' in line and '=>' in line:
         # arrow functions like const Header = () => {
         print(f"{i+1}: {line.strip()}")

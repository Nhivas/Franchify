
import os

file_path = r'c:\Files\Project\gowtham\Franchify\src\pages\Signup.jsx'

with open(file_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

new_lines = []
imports_added = False

for i, line in enumerate(lines):
    line_num = i + 1
    
    # Insert new imports 
    if "import { teamPortalManager } from '../services/TeamPortalManager';" in line:
        new_lines.append(line)
        new_lines.append("import TreeVisualization from '../components/dashboard/TreeVisualization';\n")
        continue

    # Remove TreeVisualization definition (26-375)
    # NOTE: Line numbers are from Step 530/535 view.
    # Be careful with line ranges.
    if 26 <= line_num <= 375:
        continue
        
    new_lines.append(line)

with open(file_path, 'w', encoding='utf-8') as f:
    f.writelines(new_lines)

print("Successfully removed TreeVisualization from Signup.jsx")

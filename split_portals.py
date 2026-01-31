
import os

source_file = r'c:\Files\Project\gowtham\Franchify\src\pages\Signup.jsx'
out_dir = r'c:\Files\Project\gowtham\Franchify\src\pages\portals'
os.makedirs(out_dir, exist_ok=True)

# Common imports block
imports_block = """import React, { useState, useEffect } from 'react';
import {
  Wallet, TrendingUp, Award, MoreVertical, Shield, Instagram,
  Lock, Package, Tag, Coins, Trophy, Settings, CheckCircle, AlertTriangle,
  MessageSquare, Search, User, ChevronDown, ChevronUp, ChevronRight, Check,
  LogOut, Copy, X, Menu, Plus, Edit, Trash2, Upload, XCircle,
  Star
} from 'lucide-react';
import { treeManager } from '../../services/MLMTreeManager';
import { portalManager } from '../../services/PortalManager';
import { teamPortalManager } from '../../services/TeamPortalManager';
import { mockAuth } from '../../services/mockAuth';

// Mock Firebase for auth calls
const mockFirebaseAuth = {};

"""

# Specific imports for PortalView
portal_view_imports = imports_block + "import CustomerDashboard from '../dashboards/CustomerDashboard';\n"

with open(source_file, 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Ranges (0-based inclusive start, exclusive end)
# Based on find_functions output from Step 606 (line numbers are 1-based)

# CustomerPortalLanding + Router: 37 to 228
# PortalView (includes Registration, Login): 228 to 740
# ManageCustomerPortal (includes steps): 740 to 1531
# ManageTeamPortal (includes steps): 1531 to 2218

components = [
    {
        'file': 'CustomerPortalLanding.jsx', 
        'range': (36, 227),  # 37-1 to 228-1
        'imports': imports_block
    },
    {
        'file': 'PortalView.jsx', 
        'range': (227, 739), # 228-1 to 740-1
        'imports': portal_view_imports
    },
    {
        'file': 'ManageCustomerPortal.jsx', 
        'range': (739, 1530), # 740-1 to 1531-1
        'imports': imports_block
    },
    {
        'file': 'ManageTeamPortal.jsx', 
        'range': (1530, 2217), # 1531-1 to 2218-1
        'imports': imports_block
    }
]

for comp in components:
    content = lines[comp['range'][0]:comp['range'][1]]
    
    # Process exports: add 'export default' to the main function
    # Main function usually matches the file name (without .jsx)
    main_func_name = comp['file'].replace('.jsx', '')
    
    # Check if main function is defined in content
    # If merged file (like PortalView has Login/Reg), we probably want to export the main one as default.
    # And export others as named exports? Or just define them locally.
    
    modified_content = []
    for line in content:
        if f"function {main_func_name}" in line:
            line = line.replace('function ', 'export default function ')
        # Only export main function as default.
        # Helper components defined in the same file can stay local or be exported if needed.
        # For PortalView, it uses PortalLogin and PortalRegistration.
        # If they are top-level functions in the chunk, they are available.
        # No need to export PortalLogin/Registration if only used internally by PortalView.
        # But wait, are they used elsewhere?
        # PortalLogin is used by PortalView.
        # Is PortalLogin used by `Signup.jsx` router?
        # find_functions showed `function PortalLogin`.
        # `Signup.jsx` router logic (lines 3356+ `renderCurrentView`) might use them.
        modified_content.append(line)

    with open(os.path.join(out_dir, comp['file']), 'w', encoding='utf-8') as f:
        f.write(comp['imports'])
        f.writelines(modified_content)
        print(f"Created {comp['file']}")

# Update Signup.jsx
new_signup_lines = []
skip_ranges = [c['range'] for c in components]

for i, line in enumerate(lines):
    idx = i
    
    skip = False
    for start, end in skip_ranges:
        if start <= idx < end:
            skip = True
            break
            
    if skip:
        continue
        
    if "import ForgotPassword" in line:
        new_signup_lines.append(line)
        new_signup_lines.append("import CustomerPortalLanding from '../pages/portals/CustomerPortalLanding';\n")
        new_signup_lines.append("import PortalView from '../pages/portals/PortalView';\n")
        new_signup_lines.append("import ManageCustomerPortal from '../pages/portals/ManageCustomerPortal';\n")
        new_signup_lines.append("import ManageTeamPortal from '../pages/portals/ManageTeamPortal';\n")
        continue

    new_signup_lines.append(line)

with open(source_file, 'w', encoding='utf-8') as f:
    f.writelines(new_signup_lines)

print("Successfully extracted portal pages")

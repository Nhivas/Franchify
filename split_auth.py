
import os

source_file = r'c:\Files\Project\gowtham\Franchify\src\pages\Signup.jsx'
out_dir = r'c:\Files\Project\gowtham\Franchify\src\pages\auth'
os.makedirs(out_dir, exist_ok=True)

# Imports to prepend to new files
imports_block = """import React, { useState, useEffect } from 'react';
import {
  Wallet, TrendingUp, Award, MoreVertical, Shield, Instagram,
  Lock, Package, Tag, Coins, Trophy, Settings, CheckCircle, AlertTriangle,
  MessageSquare, Search, User, ChevronDown, ChevronUp, ChevronRight, Check,
  LogOut, Copy, X, Menu, Plus, Edit, Trash2, Upload, XCircle,
  Star
} from 'lucide-react';
import { treeManager } from '../../services/MLMTreeManager';
import { mockAuth } from '../../services/mockAuth';

// Mock Firebase for auth calls
const mockFirebaseAuth = {};

"""

with open(source_file, 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Ranges (0-based exclusive for python slice) based on 1-based start lines:
# CustomerRegistration: 32 to 306-1 = 305
# BrandOwnerRegistration: 306 to 640-1 = 639
# TwoFactorAuthSetup: 640 to 917-1 = 916
# Login: 917 to 1020-1 = 1019
# ForgotPassword: 1020 to 1085-1 = 1084

# Indices (lines list is 0-indexed)
# Line 32 is index 31.
# Line 306 is index 305.
# So slice [31:305] maps to lines 32..306(exclusive).
# Wait, line 306 is start of next. So [31:305] is correct.

components = [
    {'name': 'CustomerRegistration', 'range': (31, 305)},
    {'name': 'BrandOwnerRegistration', 'range': (305, 639)},
    {'name': 'TwoFactorAuthSetup', 'range': (639, 916)},
    {'name': 'Login', 'range': (916, 1019)},
    {'name': 'ForgotPassword', 'range': (1019, 1084)}
]

for comp in components:
    content = lines[comp['range'][0]:comp['range'][1]]
    if content and content[0].strip().startswith('function '):
        content[0] = content[0].replace('function ', 'export default function ')
    
    with open(os.path.join(out_dir, f"{comp['name']}.jsx"), 'w', encoding='utf-8') as f:
        f.write(imports_block)
        f.writelines(content)
        print(f"Created {comp['name']}.jsx")

# Update Signup.jsx
new_signup_lines = []

# Define cut ranges to skip
skip_ranges = [c['range'] for c in components]

for i, line in enumerate(lines):
    idx = i
    
    # Check if inside any skip range
    skip = False
    for start, end in skip_ranges:
        if start <= idx < end:
            skip = True
            break
            
    if skip:
        continue
        
    # Inject imports before first component extraction point (around line 32/index 31)
    # We can inject at the top where we see "import BrandOwnerDashboard"
    if "import BrandOwnerDashboard" in line:
        new_signup_lines.append(line)
        new_signup_lines.append("import CustomerRegistration from '../pages/auth/CustomerRegistration';\n")
        new_signup_lines.append("import BrandOwnerRegistration from '../pages/auth/BrandOwnerRegistration';\n")
        new_signup_lines.append("import TwoFactorAuthSetup from '../pages/auth/TwoFactorAuthSetup';\n")
        new_signup_lines.append("import Login from '../pages/auth/Login';\n")
        new_signup_lines.append("import ForgotPassword from '../pages/auth/ForgotPassword';\n")
        continue
        
    new_signup_lines.append(line)

with open(source_file, 'w', encoding='utf-8') as f:
    f.writelines(new_signup_lines)

print("Successfully extracted auth pages")

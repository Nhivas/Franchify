
import os

source_file = r'c:\Files\Project\gowtham\Franchify\src\pages\Signup.jsx'
out_dir = r'c:\Files\Project\gowtham\Franchify\src\pages\dashboards'
os.makedirs(out_dir, exist_ok=True)

# Imports to prepend to new files
imports_block = """import React, { useState, useEffect, useRef } from 'react';
import {
  Wallet, TrendingUp, Award, MoreVertical, Shield, Instagram,
  Lock, Package, Tag, Coins, Trophy, Settings, CheckCircle, AlertTriangle,
  MessageSquare, Search, User, ChevronDown, ChevronUp, ChevronRight, Check,
  LogOut, Copy, X, Menu, Plus, Edit, Trash2, Upload, XCircle,
  Star
} from 'lucide-react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import TreeVisualization from '../../components/dashboard/TreeVisualization';
import { treeManager } from '../../services/MLMTreeManager';
import { portalManager } from '../../services/PortalManager';
import { teamPortalManager } from '../../services/TeamPortalManager';
import { CartContext } from '../../context/CartContext';
import { mockAuth } from '../../services/mockAuth';

// Mock Firebase for auth calls if needed
const mockFirebaseAuth = {};

"""

with open(source_file, 'r', encoding='utf-8') as f:
    lines = f.readlines()

# indices are 0-based.
# CustomerDashboard: 30 to 1858 (inclusive 1-based) -> 29 to 1858 (exclusive 0-based for slice? No)
# Lines 30-1858 in 1-based means indices 29 to 1858?
# Python slice [start:end] is exclusive of end.
# Index 29 is line 30.
# Index 1857 is line 1858.
# So slice [29:1858] gives 29..1857.
range_customer = (29, 1858)
range_brand = (1858, 7595)

# Extract CustomerDashboard
customer_content = lines[range_customer[0]:range_customer[1]]
# Make sure we export it
if customer_content and customer_content[0].strip().startswith('function '):
    customer_content[0] = customer_content[0].replace('function ', 'export default function ')

with open(os.path.join(out_dir, 'CustomerDashboard.jsx'), 'w', encoding='utf-8') as f:
    f.write(imports_block)
    f.writelines(customer_content)

# Extract BrandOwnerDashboard
brand_content = lines[range_brand[0]:range_brand[1]]
if brand_content and brand_content[0].strip().startswith('function '):
    brand_content[0] = brand_content[0].replace('function ', 'export default function ')

with open(os.path.join(out_dir, 'BrandOwnerDashboard.jsx'), 'w', encoding='utf-8') as f:
    f.write(imports_block)
    f.writelines(brand_content)

# Update Signup.jsx
new_signup_lines = []
imports_added = False

for i, line in enumerate(lines):
    idx = i 
    if idx < range_customer[0]:
        # Pre-content (Imports in Signup.jsx)
        # We need to add imports for the new dashboards
        if "import TreeVisualization" in line:
             new_signup_lines.append(line)
             new_signup_lines.append("import CustomerDashboard from '../pages/dashboards/CustomerDashboard';\n")
             new_signup_lines.append("import BrandOwnerDashboard from '../pages/dashboards/BrandOwnerDashboard';\n")
             continue
        new_signup_lines.append(line)
    elif idx >= range_customer[0] and idx < range_brand[1]:
        # Skip content
        continue
    else:
        # Post-content
        new_signup_lines.append(line)

with open(source_file, 'w', encoding='utf-8') as f:
    f.writelines(new_signup_lines)

print("Successfully extracted dashboards")

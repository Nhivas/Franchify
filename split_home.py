
import os

source_file = r'c:\Files\Project\gowtham\Franchify\src\pages\Home.jsx'
home_dir = r'c:\Files\Project\gowtham\Franchify\src\pages\home'
static_dir = r'c:\Files\Project\gowtham\Franchify\src\pages\static'
comp_dir = r'c:\Files\Project\gowtham\Franchify\src\components\home'

os.makedirs(home_dir, exist_ok=True)
os.makedirs(static_dir, exist_ok=True)
os.makedirs(comp_dir, exist_ok=True)

# Common imports
base_imports = """import React, { useState, useEffect, useContext, useRef } from 'react';
import { 
  Menu, X, ChevronDown, ChevronUp, Search, Heart, Plus,
  Star, Share2, Play, User, Upload, CheckCircle,
  Instagram, Youtube, Linkedin, Twitter,
  Eye, ShoppingCart, Copy, Check, Minus, Plus as PlusIcon,
  Package, CreditCard, MapPin, Calendar, Download,
  Filter, Clock, CheckCircle2, Truck, Home,
  Phone, Mail, MessageCircle,  ArrowLeft,
  HelpCircle
} from 'lucide-react';
import { CartContext } from '../../context/CartContext';
import { productsData } from '../../data/products';
"""

# Page imports (Header/Footer)
page_imports = base_imports + """import HomeHeader from '../../components/home/HomeHeader';
import HomeFooter from '../../components/home/HomeFooter';
"""

# Landing Page also needs these
landing_imports = page_imports + """import ShareProductModal from '../../components/common/ShareProductModal';
import ProductFilter from '../../components/home/ProductFilter';
"""

# Map of components to extract
# file: filename without extension
# comp: Component function name in code
# start: start line (1-based)
# dir: output directory
# imports: imports string

layout_map = [
    {'file': 'HomeHeader', 'comp': 'HomeHeader', 'start': 1315, 'dir': comp_dir, 'imports': base_imports}, # Was Header
    {'file': 'HomeFooter', 'comp': 'HomeFooter', 'start': 1643, 'dir': comp_dir, 'imports': base_imports}, # Was Footer
]

pages_map = [
    {'file': 'Wishlist', 'comp': 'WishlistPage', 'start': 1216, 'dir': home_dir, 'imports': page_imports},
    {'file': 'ShoppingCart', 'comp': 'ShoppingCartPage', 'start': 1837, 'dir': home_dir, 'imports': page_imports},
    {'file': 'Checkout', 'comp': 'CheckoutPage', 'start': 2200, 'dir': home_dir, 'imports': page_imports},
    {'file': 'OrderSummary', 'comp': 'OrderSummaryPage', 'start': 2727, 'dir': home_dir, 'imports': page_imports},
    {'file': 'OrderHistory', 'comp': 'OrderHistoryPage', 'start': 3113, 'dir': home_dir, 'imports': page_imports},
    {'file': 'OrderTracking', 'comp': 'OrderTrackingPage', 'start': 3381, 'dir': home_dir, 'imports': page_imports},
    {'file': 'CategoryPage', 'comp': 'CategoryPage', 'start': 3798, 'dir': home_dir, 'imports': landing_imports},
    
    {'file': 'AboutUs', 'comp': 'AboutUsPage', 'start': 4544, 'dir': static_dir, 'imports': page_imports},
    {'file': 'News', 'comp': 'NewsPage', 'start': 4727, 'dir': static_dir, 'imports': page_imports},
    {'file': 'Entrepreneurs', 'comp': 'EntrepreneursPage', 'start': 4911, 'dir': static_dir, 'imports': page_imports},
    {'file': 'BrandOwners', 'comp': 'BrandOwnersPage', 'start': 5130, 'dir': static_dir, 'imports': page_imports},
    {'file': 'Founders', 'comp': 'FoundersPage', 'start': 5375, 'dir': static_dir, 'imports': page_imports},
    {'file': 'Documents', 'comp': 'DocumentsPage', 'start': 5531, 'dir': static_dir, 'imports': page_imports},
    {'file': 'Bankings', 'comp': 'BankingsPage', 'start': 5632, 'dir': static_dir, 'imports': page_imports},
    {'file': 'Legals', 'comp': 'LegalsPage', 'start': 5848, 'dir': static_dir, 'imports': page_imports},
    {'file': 'Services', 'comp': 'ServicesPage', 'start': 5906, 'dir': static_dir, 'imports': page_imports},
    {'file': 'ContactUs', 'comp': 'ContactUsPage', 'start': 6495, 'dir': static_dir, 'imports': page_imports},
    
    {'file': 'LandingPage', 'comp': 'LandingPage', 'start': 7089, 'dir': home_dir, 'imports': landing_imports},
]

all_comps = sorted(layout_map + pages_map, key=lambda x: x['start'])

with open(source_file, 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, comp in enumerate(all_comps):
    current_start = comp['start'] - 1
    if i < len(all_comps) - 1:
        next_start = all_comps[i+1]['start'] - 1
    else:
        # Until FashionWebApp start (8292)
        next_start = 8292 - 1
    
    content = lines[current_start:next_start]
    
    # Rename Header/Footer logic
    if comp['file'] == 'HomeHeader':
         for j, line in enumerate(content):
            if 'const Header =' in line:
                content[j] = line.replace('const Header =', 'const HomeHeader =')
                break
    elif comp['file'] == 'HomeFooter':
         for j, line in enumerate(content):
            if 'const Footer =' in line:
                content[j] = line.replace('const Footer =', 'const HomeFooter =')
                break

    # Fix JSX usage of Header/Footer
    processed_content = []
    for line in content:
        line = line.replace('<Header', '<HomeHeader').replace('<Footer', '<HomeFooter')
        processed_content.append(line)

    # Add export
    processed_content.append(f"\nexport default {comp['comp']};\n")

    with open(os.path.join(comp['dir'], f"{comp['file']}.jsx"), 'w', encoding='utf-8') as f:
        f.write(comp['imports'])
        f.writelines(processed_content)
        print(f"Created {comp['file']}.jsx")

# Reconstruct Home.jsx
fashion_webapp_start = 8292 - 1
fashion_app_content = lines[fashion_webapp_start:]

home_imports = """import React, { useState, useEffect } from 'react';
import { CartProvider } from '../context/CartContext';

// Page Imports
import LandingPage from './home/LandingPage';
import WishlistPage from './home/Wishlist';
import ShoppingCartPage from './home/ShoppingCart';
import CheckoutPage from './home/Checkout';
import OrderSummaryPage from './home/OrderSummary';
import OrderHistoryPage from './home/OrderHistory';
import OrderTrackingPage from './home/OrderTracking';
import CategoryPage from './home/CategoryPage';

// Static Pages
import AboutUsPage from './static/AboutUs';
import NewsPage from './static/News';
import EntrepreneursPage from './static/Entrepreneurs';
import BrandOwnersPage from './static/BrandOwners';
import FoundersPage from './static/Founders';
import DocumentsPage from './static/Documents';
import BankingsPage from './static/Bankings';
import LegalsPage from './static/Legals';
import ServicesPage from './static/Services';
import ContactUsPage from './static/ContactUs';

"""

with open(source_file, 'w', encoding='utf-8') as f:
    f.write(home_imports)
    f.writelines(fashion_app_content)

print("Successfully split Home.jsx")

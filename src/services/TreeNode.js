
// Binary Tree Node class
export class TreeNode {
  constructor(id, name, email, userType, level = 0) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.userType = userType;
    this.level = level;
    this.left = null;
    this.right = null;
    this.parent = null;
    this.directReferrals = []; // IDs of ALL direct children (not just left/right)
    this.directParentId = null; // Who referred this user
    this.directIncome = 0;
    this.indirectIncome = 0;
    this.totalSales = 0;
    this.leftSubtreeSales = 0;
    this.rightSubtreeSales = 0;
    this.carryForwardLeft = 0;
    this.carryForwardRight = 0;
    this.height = 1;
    this.brandName = "";
    // New properties for dashboard
    this.kycVerified = false;
    this.kycData = null;
    this.bankAccount = null;
    this.mobile = "";
    this.joinDate = new Date().toISOString().split('T')[0];
    this.products = [];
    // New properties for credit wallet system
    this.creditWallet = 0;
    this.creditHistory = [];
    this.franchiseATurnover = 0; // Track turnover from direct children in left side
    this.franchiseBTurnover = 0; // Track turnover from direct children in right side
    // Initialize eWallet to 0
    this.eWallet = 0;
    // Track original logical parent for customers moved due to brand owner insertion
    this.logicalParentId = null;
  }
}

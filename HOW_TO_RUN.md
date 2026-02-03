# 🎯 How to Run the Migration - Simple Guide

## Prerequisites Check

Before running the migration, make sure you have:

```bash
# Check Node.js version (need 18+)
node --version

# Check npm
npm --version

# If Angular CLI is not installed, the script will install it automatically
```

## Step-by-Step Instructions

### 1️⃣ Make Script Executable (if needed)

```bash
chmod +x migrate-to-angular.sh
```

### 2️⃣ Run the Migration Script

```bash
./migrate-to-angular.sh
```

**What happens:**
- ✅ Creates new Angular project named `travel-request-angular`
- ✅ Installs Angular CLI (if not present)
- ✅ Installs all dependencies (Angular Material, Tailwind, etc.)
- ✅ Generates 20+ components
- ✅ Creates 4 services
- ✅ Sets up models and interfaces
- ✅ Configures Tailwind CSS
- ✅ Adds mock data

**Time:** ~5-10 minutes (depending on internet speed)

### 3️⃣ Navigate to New Project

```bash
cd travel-request-angular
```

### 4️⃣ Install Dependencies (if needed)

```bash
npm install
```

### 5️⃣ Start Development Server

```bash
ng serve
```

**Output should show:**
```
** Angular Live Development Server is listening on localhost:4200 **
✔ Compiled successfully.
```

### 6️⃣ Open in Browser

Navigate to: **http://localhost:4200**

You should see the Travel Request Management System running in Angular! 🎉

## Visual Flow

```
┌─────────────────────────────────────┐
│  Current React Project              │
│  (Travel-Request-Management-System) │
└──────────────┬──────────────────────┘
               │
               │ Run: ./migrate-to-angular.sh
               ↓
┌─────────────────────────────────────┐
│  Script Creates:                    │
│  - New folder: travel-request-angular│
│  - Installs Angular CLI             │
│  - Generates all components         │
│  - Configures Tailwind CSS          │
│  - Sets up services & models        │
└──────────────┬──────────────────────┘
               │
               │ cd travel-request-angular
               ↓
┌─────────────────────────────────────┐
│  New Angular Project                │
│  (travel-request-angular)           │
└──────────────┬──────────────────────┘
               │
               │ npm install (if needed)
               ↓
┌─────────────────────────────────────┐
│  Dependencies Installed             │
└──────────────┬──────────────────────┘
               │
               │ ng serve
               ↓
┌─────────────────────────────────────┐
│  Development Server Running         │
│  http://localhost:4200              │
└─────────────────────────────────────┘
```

## Folder Structure After Migration

```
Your-Workspace/
├── Travel-Request-Management-System--1-/  ← Original React project
│   ├── src/
│   ├── package.json
│   └── ...
│
└── travel-request-angular/                ← New Angular project
    ├── src/
    │   └── app/
    │       ├── components/
    │       ├── services/
    │       └── models/
    ├── package.json
    ├── angular.json
    └── ...
```

## Testing the Application

Once the server is running:

1. **Switch User Roles**
   - Click on Employee, Manager, Admin, or Finance buttons in the header
   - Each role shows a different dashboard

2. **Create Travel Request** (Employee role)
   - Click "New Travel Request" button
   - Follow the 4-step wizard

3. **Review Requests** (Manager role)
   - Switch to Manager role
   - See pending approvals

4. **Manage Bookings** (Admin role)
   - Switch to Admin role
   - View approved requests

5. **Financial Overview** (Finance role)
   - Switch to Finance role
   - See financial reports

## Common Commands

```bash
# Start development server
ng serve

# Start on different port
ng serve --port 4300

# Build for production
ng build --configuration production

# Run tests
ng test

# Generate new component
ng generate component components/my-component

# Generate new service
ng generate service services/my-service

# Stop server
Ctrl + C
```

## Troubleshooting

### Issue: "ng: command not found"
**Solution:**
```bash
npm install -g @angular/cli@latest
```

### Issue: "Port 4200 is already in use"
**Solution:**
```bash
ng serve --port 4300
```

### Issue: Module not found errors
**Solution:**
```bash
cd travel-request-angular
rm -rf node_modules package-lock.json
npm install
```

### Issue: Script permission denied
**Solution:**
```bash
chmod +x migrate-to-angular.sh
```

## What to Do After Migration

1. **Explore the Code**
   - Check `src/app/components/` for all components
   - Review `src/app/services/` for services
   - Look at `src/app/models/` for type definitions

2. **Read Documentation**
   - `MIGRATION_GUIDE.md` - Complete guide
   - `REACT_TO_ANGULAR_CHEATSHEET.md` - Syntax reference
   - `FOLDER_STRUCTURE_COMPARISON.md` - Structure comparison

3. **Implement Features**
   - Complete the wizard steps
   - Add form validation
   - Connect to backend API
   - Implement file uploads

4. **Customize**
   - Update styles in component `.scss` files
   - Modify templates in `.html` files
   - Add new components as needed

## Quick Reference

| Task | Command |
|------|---------|
| Run migration | `./migrate-to-angular.sh` |
| Go to project | `cd travel-request-angular` |
| Install deps | `npm install` |
| Start server | `ng serve` |
| Open browser | `http://localhost:4200` |
| Stop server | `Ctrl + C` |
| New component | `ng g c components/name` |
| New service | `ng g s services/name` |

## Success Indicators

✅ Script completes without errors  
✅ `travel-request-angular` folder created  
✅ `ng serve` starts successfully  
✅ Browser shows the application  
✅ Can switch between user roles  
✅ Dashboard displays correctly  

## Need Help?

1. Check the error message
2. Review `MIGRATION_GUIDE.md`
3. Check Angular documentation: https://angular.io
4. Verify Node.js version: `node --version` (need 18+)

---

**Ready? Let's migrate! 🚀**

```bash
./migrate-to-angular.sh
```


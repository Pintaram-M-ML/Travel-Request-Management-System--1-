#!/bin/bash

# ============================================================================
# MASTER SCRIPT - Run All Migration Phases
# Executes all 8 phases in sequence
# ============================================================================

set -e

# Colors
GREEN='\033[0;32m'
CYAN='\033[0;36m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${CYAN}"
echo "========================================================================"
echo "  COMPLETE REACT TO ANGULAR MIGRATION"
echo "  Running all 8 phases sequentially"
echo "========================================================================"
echo -e "${NC}\n"

# Make all scripts executable
chmod +x phase*.sh

# Phase 1: Project Setup
echo -e "${YELLOW}Starting Phase 1: Project Setup & Configuration...${NC}"
./phase1-setup.sh
if [ $? -ne 0 ]; then
    echo -e "${RED}Phase 1 failed. Aborting.${NC}"
    exit 1
fi

# Phase 2: Models
echo -e "${YELLOW}Starting Phase 2: Models & Interfaces...${NC}"
./phase2-models.sh
if [ $? -ne 0 ]; then
    echo -e "${RED}Phase 2 failed. Aborting.${NC}"
    exit 1
fi

# Phase 3: Services
echo -e "${YELLOW}Starting Phase 3: Core Services...${NC}"
./phase3-services.sh
if [ $? -ne 0 ]; then
    echo -e "${RED}Phase 3 failed. Aborting.${NC}"
    exit 1
fi

# Phase 4: UI Components
echo -e "${YELLOW}Starting Phase 4: Shared UI Components...${NC}"
./phase4-ui-components.sh
if [ $? -ne 0 ]; then
    echo -e "${RED}Phase 4 failed. Aborting.${NC}"
    exit 1
fi

# Phase 5: Dashboard
echo -e "${YELLOW}Starting Phase 5: Dashboard & Header...${NC}"
./phase5-dashboard.sh
if [ $? -ne 0 ]; then
    echo -e "${RED}Phase 5 failed. Aborting.${NC}"
    exit 1
fi

# Phase 6: Role Dashboards
echo -e "${YELLOW}Starting Phase 6: Role-Based Dashboards...${NC}"
./phase6-role-dashboards.sh
if [ $? -ne 0 ]; then
    echo -e "${RED}Phase 6 failed. Aborting.${NC}"
    exit 1
fi

# Phase 7: Request Details (if exists)
if [ -f "phase7-request-details.sh" ]; then
    echo -e "${YELLOW}Starting Phase 7: Request Details & Actions...${NC}"
    ./phase7-request-details.sh
    if [ $? -ne 0 ]; then
        echo -e "${RED}Phase 7 failed. Aborting.${NC}"
        exit 1
    fi
fi

# Phase 8: Wizard (if exists)
if [ -f "phase8-wizard.sh" ]; then
    echo -e "${YELLOW}Starting Phase 8: Travel Request Wizard...${NC}"
    ./phase8-wizard.sh
    if [ $? -ne 0 ]; then
        echo -e "${RED}Phase 8 failed. Aborting.${NC}"
        exit 1
    fi
fi

# Success
echo -e "${GREEN}"
echo "========================================================================"
echo "  ✓ ALL PHASES COMPLETE!"
echo "========================================================================"
echo -e "${NC}"
echo -e "${CYAN}Your Angular application is ready!${NC}\n"
echo -e "${YELLOW}To start the application:${NC}"
echo -e "  cd travel-request-angular"
echo -e "  ng serve"
echo -e "  Open http://localhost:4200\n"
echo -e "${GREEN}Migration completed successfully!${NC}\n"


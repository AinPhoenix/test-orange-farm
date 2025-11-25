// ============================================================================
// OrangeFarm Dashboard Component
// ============================================================================

import React, { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { Container, MainContent, Grid, ResponsiveGrid } from './styles';
import { MobileNav } from './MobileNav';
import { Sidebar } from './Sidebar';
import { MetricsCard } from './MetricsCard';
import { QuarterGoalCard } from './QuarterGoalCard';
import { CustomersCard } from './CustomersCard';
import { GrowthCard } from './GrowthCard';
import { ChatsCard } from './ChatsCard';
import { TopStatesCard } from './TopStatesCard';
import { NewDealsCard } from './NewDealsCard';
import { useCustomers } from '../../context/CustomerContext';

// ============================================================================
// Main Dashboard Component
// ============================================================================

export default function OrangeFarmDashboard() {
    // State management
    const [selectedNav, setSelectedNav] = useState('Dashboard');
    const [isCustomersDropdownOpen, setIsCustomersDropdownOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    
    // Fetch customer data
    const { customers: apiCustomers, isLoading, isError } = useCustomers();

    // Transform API data to component format
    const customers = apiCustomers ? apiCustomers.map((user, index) => ({
        name: `${user.name.first} ${user.name.last}`,
        company: user.location.city,
        color: ['#8B4513', '#20B2AA', '#DAA520', '#708090'][index],
        highlighted: index === 1,
        avatar: user.picture.thumbnail
    })) : [];

    // Static data
    const states = [
        { name: 'NY', value: '120K', percentage: 100 },
        { name: 'MA', value: '80K', percentage: 67 },
        { name: 'NH', value: '70K', percentage: 58 },
        { name: 'OR', value: '50K', percentage: 42 },
    ];

    const deals = [
        'Fruit2Go', "Marshall's MKT", 'CCNT',
        'Mini-market', 'Brazil Vegan', 'Target'
    ];

    const growthData = [
        { month: 'Jan', value: 130 },
        { month: 'Feb', value: 5 },
        { month: 'Mar', value: 160 },
        { month: 'Apr', value: 20 },
        { month: 'May', value: 170 },
        { month: 'Jun', value: 10 }
    ];

    return (
        <Container>
            {/* Mobile Navigation Bar */}
            <MobileNav isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

            {/* Sidebar Navigation */}
            <Sidebar
                isMinimized={isMinimized}
                isMobileOpen={isMobileOpen}
                selectedNav={selectedNav}
                setSelectedNav={setSelectedNav}
                isCustomersDropdownOpen={isCustomersDropdownOpen}
                setIsCustomersDropdownOpen={setIsCustomersDropdownOpen}
                setIsMinimized={setIsMinimized}
                setIsMobileOpen={setIsMobileOpen}
            />

            {/* Main Content Area */}
            <MainContent>
                {/* Metrics Overview Cards */}
                <Grid>
                    <MetricsCard
                        title="Revenues"
                        value="15%"
                        label="Increase compared to last week"
                        linkText="Revenues report"
                        icon={TrendingUp}
                    />
                    <MetricsCard
                        title="Lost deals"
                        value="4%"
                        label="You closed 96 out of 100 deals"
                        linkText="All deals"
                    />
                    <QuarterGoalCard />
                </Grid>

                {/* Customers and Growth Section */}
                <ResponsiveGrid style={{ gridTemplateColumns: '1fr 1fr' }}>
                    <CustomersCard
                        customers={customers}
                        isLoading={isLoading}
                        isError={isError}
                    />
                    <GrowthCard data={growthData} />
                </ResponsiveGrid>

                {/* Bottom Section - Chats, States, and Deals */}
                <ResponsiveGrid style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                    <ChatsCard
                        customers={customers}
                        isLoading={isLoading}
                        isError={isError}
                    />
                    <TopStatesCard states={states} />
                    <NewDealsCard deals={deals} />
                </ResponsiveGrid>
            </MainContent>
        </Container>
    );
}

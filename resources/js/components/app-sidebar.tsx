import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavGroup } from '@/types';
import { Link } from '@inertiajs/react';
import { Bike, ChartNoAxesColumn, Clock3, CreditCard, Info, LayoutGrid, MapPin, Route, Server } from 'lucide-react';
import AppLogo from './app-logo';

const mainNavGroups: NavGroup[] = [
    {
        title: 'Overview',
        items: [
            {
                title: 'Dashboard',
                url: '/dashboard#overview',
                icon: LayoutGrid,
            },
        ],
    },
    {
        title: 'Manage',
        items: [
            { title: 'Bicycles', url: '/dashboard#bicycles', icon: Bike },
            { title: 'Stations', url: '/dashboard#stations', icon: MapPin },
            { title: 'User Cards', url: '/dashboard#user-cards', icon: CreditCard },
            { title: 'Bike Trips', url: '/dashboard#bike-trips', icon: Route },
        ],
    },
    {
        title: 'Insights',
        items: [
            { title: 'Recent Trips', url: '/dashboard#recent-trips', icon: Clock3 },
            { title: 'Availability', url: '/dashboard#availability', icon: ChartNoAxesColumn },
            { title: 'Laravel Services', url: '/dashboard#services', icon: Server },
            { title: 'System Info', url: '/dashboard#system-info', icon: Info },
        ],
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain groups={mainNavGroups} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}

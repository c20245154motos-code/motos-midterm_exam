import {
    BicycleManager,
    StationManager,
    TripManager,
    UserCardManager,
    type DashboardBicycle,
    type DashboardStation,
    type DashboardTrip,
    type DashboardUserCard,
    type DashboardUserOption,
} from '@/components/dashboard-managers';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';

type DashboardProps = {
    totalBicycles: number;
    availableBicycles: number;
    rentedBicycles: number;
    maintenanceBicycles: number;
    activeRentals: number;
    totalTrips: number;
    totalStations: number;
    totalUserCards: number;
    totalRevenue: number | string;
    recentTrips: {
        id: number;
        bikeCode: string | null;
        duration: number | null;
        cost: number | string;
        isActive: boolean;
    }[];
    bicycles: DashboardBicycle[];
    trips: DashboardTrip[];
    stations: DashboardStation[];
    userCards: DashboardUserCard[];
    users: DashboardUserOption[];
    services: {
        name: string;
        className: string;
        description: string;
        recordCount: number;
    }[];
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

const currencyFormatter = new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 2,
});

const dashboardSectionIds = [
    'overview',
    'bicycles',
    'stations',
    'user-cards',
    'bike-trips',
    'recent-trips',
    'availability',
    'services',
    'system-info',
] as const;

type DashboardSection = (typeof dashboardSectionIds)[number];

const dashboardSectionTitles: Record<DashboardSection, string> = {
    overview: 'Bike Rental Dashboard',
    bicycles: 'Bicycles',
    stations: 'Stations',
    'user-cards': 'User Cards',
    'bike-trips': 'Bike Trips',
    'recent-trips': 'Recent Trips',
    availability: 'Availability',
    services: 'Laravel Services',
    'system-info': 'System Information',
};

function getDashboardSection(): DashboardSection {
    const hash = typeof window === 'undefined' ? '' : window.location.hash.slice(1);

    return dashboardSectionIds.find((section) => section === hash) ?? 'overview';
}

export default function Dashboard({
    totalBicycles,
    availableBicycles,
    rentedBicycles,
    maintenanceBicycles,
    activeRentals,
    totalTrips,
    totalStations,
    totalUserCards,
    totalRevenue,
    recentTrips,
    services,
    bicycles,
    trips,
    stations,
    userCards,
    users,
}: DashboardProps) {
    const [activeSection, setActiveSection] = useState<DashboardSection>(getDashboardSection);

    useEffect(() => {
        const updateSection = () => setActiveSection(getDashboardSection());
        window.addEventListener('hashchange', updateSection);

        return () => window.removeEventListener('hashchange', updateSection);
    }, []);

    const availability = [
        {
            label: 'Available',
            count: availableBicycles,
            color: 'bg-green-500',
            textColor: 'text-green-600',
        },
        {
            label: 'Rented',
            count: rentedBicycles,
            color: 'bg-orange-500',
            textColor: 'text-orange-500',
        },
        {
            label: 'Maintenance',
            count: maintenanceBicycles,
            color: 'bg-red-500',
            textColor: 'text-red-500',
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={dashboardSectionTitles[activeSection]} />

            <div className="flex h-full flex-1 flex-col gap-6 rounded-xl p-4">
                {/* Dashboard Header */}
                <div className={activeSection === 'overview' ? undefined : 'hidden'}>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Bicycle Rental Dashboard</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Welcome to Urban Bicycle Rental & Docking Station Network.</p>
                </div>

                {/* Statistics Cards */}
                <section
                    aria-label="Overview"
                    className={activeSection === 'overview' ? 'grid scroll-mt-24 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6' : 'hidden'}
                    id="overview"
                >
                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Total Bicycles</p>
                        <h2 className="mt-2 text-3xl font-bold text-blue-600">{totalBicycles}</h2>
                        <p className="mt-2 text-xs text-gray-500">Registered bicycles</p>
                    </div>

                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Available Bicycles</p>
                        <h2 className="mt-2 text-3xl font-bold text-green-600">{availableBicycles}</h2>
                        <p className="mt-2 text-xs text-gray-500">Ready for rental</p>
                    </div>

                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Active Rentals</p>
                        <h2 className="mt-2 text-3xl font-bold text-orange-500">{activeRentals}</h2>
                        <p className="mt-2 text-xs text-gray-500">Currently rented</p>
                    </div>

                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Total Trips</p>
                        <h2 className="mt-2 text-3xl font-bold text-indigo-600">{totalTrips}</h2>
                        <p className="mt-2 text-xs text-gray-500">Rental history records</p>
                    </div>

                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Stations</p>
                        <h2 className="mt-2 text-3xl font-bold text-cyan-600">{totalStations}</h2>
                        <p className="mt-2 text-xs text-gray-500">Docking locations</p>
                    </div>

                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">User Cards</p>
                        <h2 className="mt-2 text-3xl font-bold text-pink-600">{totalUserCards}</h2>
                        <p className="mt-2 text-xs text-gray-500">Registered rental cards</p>
                    </div>

                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Total Revenue</p>
                        <h2 className="mt-2 text-3xl font-bold text-purple-600">{currencyFormatter.format(Number(totalRevenue))}</h2>
                        <p className="mt-2 text-xs text-gray-500">Revenue from completed trips</p>
                    </div>
                </section>

                <section className={activeSection === 'services' ? 'scroll-mt-24' : 'hidden'} id="services">
                    <h2 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Laravel Services</h2>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {services.map((service) => (
                            <article
                                className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900"
                                key={service.className}
                            >
                                <h3 className="font-semibold text-gray-900 dark:text-white">{service.name}</h3>
                                <p className="mt-1 text-xs text-gray-500">{service.className}</p>
                                <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{service.description}</p>
                                <p className="mt-4 text-sm font-medium text-blue-600">{service.recordCount} records</p>
                            </article>
                        ))}
                    </div>
                </section>

                <div className="grid gap-6">
                    <div className={activeSection === 'bicycles' ? undefined : 'hidden'}>
                        <BicycleManager bicycles={bicycles} />
                    </div>
                    <div className={activeSection === 'stations' ? undefined : 'hidden'}>
                        <StationManager stations={stations} />
                    </div>
                    <div className={activeSection === 'user-cards' ? undefined : 'hidden'}>
                        <UserCardManager cards={userCards} users={users} />
                    </div>
                </div>

                <div className={activeSection === 'bike-trips' ? undefined : 'hidden'}>
                    <TripManager bicycles={bicycles} cards={userCards} stations={stations} trips={trips} />
                </div>

                {/* Main Dashboard Content */}
                <div className="grid gap-6">
                    {/* Recent Bike Trips */}
                    <div
                        className={
                            activeSection === 'recent-trips'
                                ? 'scroll-mt-24 rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900'
                                : 'hidden'
                        }
                        id="recent-trips"
                    >
                        <h2 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Recent Bike Trips</h2>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead>
                                    <tr className="border-b text-gray-500 dark:border-gray-700">
                                        <th className="p-3">Bike Code</th>
                                        <th className="p-3">Duration</th>
                                        <th className="p-3">Cost</th>
                                        <th className="p-3">Status</th>
                                    </tr>
                                </thead>

                                <tbody className="text-gray-700 dark:text-gray-300">
                                    {recentTrips.length === 0 ? (
                                        <tr>
                                            <td className="p-3 text-center text-gray-500" colSpan={4}>
                                                No trips recorded yet.
                                            </td>
                                        </tr>
                                    ) : (
                                        recentTrips.map((trip) => (
                                            <tr className="border-b last:border-0 dark:border-gray-700" key={trip.id}>
                                                <td className="p-3">{trip.bikeCode ?? 'Unknown'}</td>
                                                <td className="p-3">{trip.duration === null ? 'In progress' : `${trip.duration} min`}</td>
                                                <td className="p-3">{currencyFormatter.format(Number(trip.cost))}</td>
                                                <td className="p-3">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs ${
                                                            trip.isActive ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                                                        }`}
                                                    >
                                                        {trip.isActive ? 'Active' : 'Completed'}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Bicycle Availability */}
                    <div
                        className={
                            activeSection === 'availability'
                                ? 'scroll-mt-24 rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900'
                                : 'hidden'
                        }
                        id="availability"
                    >
                        <h2 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Bicycle Availability</h2>

                        <div className="space-y-5">
                            {availability.map((item) => {
                                const percentage = totalBicycles === 0 ? 0 : Math.min(100, (item.count / totalBicycles) * 100);

                                return (
                                    <div key={item.label}>
                                        <div className="mb-2 flex justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-300">{item.label}</span>
                                            <span className={`font-bold ${item.textColor}`}>{item.count}</span>
                                        </div>
                                        <div className="h-3 rounded-full bg-gray-200 dark:bg-gray-700">
                                            <div className={`h-3 rounded-full ${item.color}`} style={{ width: `${percentage}%` }} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Quick Information */}
                <div
                    className={
                        activeSection === 'system-info'
                            ? 'scroll-mt-24 rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900'
                            : 'hidden'
                    }
                    id="system-info"
                >
                    <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">System Information</h2>

                    <p className="text-sm text-gray-600 dark:text-gray-300">
                        This system manages bicycle rentals, user cards, bicycle availability, docking stations, trip duration, and rental payments.
                    </p>
                </div>
            </div>
        </AppLayout>
    );
}

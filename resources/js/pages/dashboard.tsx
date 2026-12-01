
import AppLayout from '@/layouts/app-layout';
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
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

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

const dashboardSections = [
    { id: 'overview', label: 'Overview' },
    { id: 'bicycles', label: 'Bicycles' },
    { id: 'stations', label: 'Stations' },
    { id: 'user-cards', label: 'User Cards' },
    { id: 'bike-trips', label: 'Bike Trips' },
    { id: 'recent-trips', label: 'Recent Trips' },
    { id: 'availability', label: 'Availability' },
    { id: 'services', label: 'Services' },
    { id: 'system-info', label: 'System Info' },
];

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
            <Head title="Bike Rental Dashboard" />

            <div className="flex h-full flex-1 flex-col gap-6 rounded-xl p-4">

                {/* Dashboard Header */}
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Bicycle Rental Dashboard
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Welcome to Urban Bicycle Rental & Docking Station Network.
                    </p>
                </div>

                <nav
                    aria-label="Dashboard sections"
                    className="sticky top-0 z-10 -mx-4 border-b bg-white/95 px-4 py-2 backdrop-blur dark:border-gray-700 dark:bg-gray-950/95"
                >
                    <div className="flex gap-2 overflow-x-auto">
                        {dashboardSections.map((section) => (
                            <a
                                className="whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
                                href={`#${section.id}`}
                                key={section.id}
                            >
                                {section.label}
                            </a>
                        ))}
                    </div>
                </nav>

                {/* Statistics Cards */}
                <section
                    aria-label="Overview"
                    className="scroll-mt-24 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
                    id="overview"
                >

                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Total Bicycles
                        </p>
                        <h2 className="mt-2 text-3xl font-bold text-blue-600">
                            {totalBicycles}
                        </h2>
                        <p className="mt-2 text-xs text-gray-500">
                            Registered bicycles
                        </p>
                    </div>

                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Available Bicycles
                        </p>
                        <h2 className="mt-2 text-3xl font-bold text-green-600">
                            {availableBicycles}
                        </h2>
                        <p className="mt-2 text-xs text-gray-500">
                            Ready for rental
                        </p>
                    </div>

                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Active Rentals
                        </p>
                        <h2 className="mt-2 text-3xl font-bold text-orange-500">
                            {activeRentals}
                        </h2>
                        <p className="mt-2 text-xs text-gray-500">
                            Currently rented
                        </p>
                    </div>

                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Total Trips
                        </p>
                        <h2 className="mt-2 text-3xl font-bold text-indigo-600">
                            {totalTrips}
                        </h2>
                        <p className="mt-2 text-xs text-gray-500">
                            Rental history records
                        </p>
                    </div>

                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Stations
                        </p>
                        <h2 className="mt-2 text-3xl font-bold text-cyan-600">
                            {totalStations}
                        </h2>
                        <p className="mt-2 text-xs text-gray-500">
                            Docking locations
                        </p>
                    </div>

                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            User Cards
                        </p>
                        <h2 className="mt-2 text-3xl font-bold text-pink-600">
                            {totalUserCards}
                        </h2>
                        <p className="mt-2 text-xs text-gray-500">
                            Registered rental cards
                        </p>
                    </div>

                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Total Revenue
                        </p>
                        <h2 className="mt-2 text-3xl font-bold text-purple-600">
                            {currencyFormatter.format(Number(totalRevenue))}
                        </h2>
                        <p className="mt-2 text-xs text-gray-500">
                            Revenue from completed trips
                        </p>
                    </div>

                </section>

                <section className="scroll-mt-24" id="services">
                    <h2 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
                        Laravel Services
                    </h2>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {services.map((service) => (
                            <article
                                className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900"
                                key={service.className}
                            >
                                <h3 className="font-semibold text-gray-900 dark:text-white">
                                    {service.name}
                                </h3>
                                <p className="mt-1 text-xs text-gray-500">
                                    {service.className}
                                </p>
                                <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                                    {service.description}
                                </p>
                                <p className="mt-4 text-sm font-medium text-blue-600">
                                    {service.recordCount} records
                                </p>
                            </article>
                        ))}
                    </div>
                </section>

                <div className="grid gap-6 xl:grid-cols-2">
                    <BicycleManager bicycles={bicycles} />
                    <StationManager stations={stations} />
                    <UserCardManager cards={userCards} users={users} />
                </div>

                <TripManager
                    bicycles={bicycles}
                    cards={userCards}
                    stations={stations}
                    trips={trips}
                />

                {/* Main Dashboard Content */}
                <div className="grid gap-6 lg:grid-cols-2">

                    {/* Recent Bike Trips */}
                    <div
                        className="scroll-mt-24 rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900"
                        id="recent-trips"
                    >

                        <h2 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
                            Recent Bike Trips
                        </h2>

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
                                            <td
                                                className="p-3 text-center text-gray-500"
                                                colSpan={4}
                                            >
                                                No trips recorded yet.
                                            </td>
                                        </tr>
                                    ) : (
                                        recentTrips.map((trip) => (
                                            <tr
                                                className="border-b last:border-0 dark:border-gray-700"
                                                key={trip.id}
                                            >
                                                <td className="p-3">{trip.bikeCode ?? 'Unknown'}</td>
                                                <td className="p-3">
                                                    {trip.duration === null
                                                        ? 'In progress'
                                                        : `${trip.duration} min`}
                                                </td>
                                                <td className="p-3">
                                                    {currencyFormatter.format(Number(trip.cost))}
                                                </td>
                                                <td className="p-3">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs ${
                                                            trip.isActive
                                                                ? 'bg-orange-100 text-orange-700'
                                                                : 'bg-green-100 text-green-700'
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
                        className="scroll-mt-24 rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900"
                        id="availability"
                    >

                        <h2 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
                            Bicycle Availability
                        </h2>

                        <div className="space-y-5">
                            {availability.map((item) => {
                                const percentage =
                                    totalBicycles === 0
                                        ? 0
                                        : Math.min(
                                              100,
                                              (item.count / totalBicycles) * 100,
                                          );

                                return (
                                    <div key={item.label}>
                                        <div className="mb-2 flex justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-300">
                                                {item.label}
                                            </span>
                                            <span className={`font-bold ${item.textColor}`}>
                                                {item.count}
                                            </span>
                                        </div>
                                        <div className="h-3 rounded-full bg-gray-200 dark:bg-gray-700">
                                            <div
                                                className={`h-3 rounded-full ${item.color}`}
                                                style={{ width: `${percentage}%` }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                </div>

                {/* Quick Information */}
                <div
                    className="scroll-mt-24 rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900"
                    id="system-info"
                >
                    <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">
                        System Information
                    </h2>

                    <p className="text-sm text-gray-600 dark:text-gray-300">
                        This system manages bicycle rentals, user cards,
                        bicycle availability, docking stations, trip duration,
                        and rental payments.
                    </p>
                </div>

            </div>
        </AppLayout>
    );
}


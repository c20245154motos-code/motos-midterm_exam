
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Dashboard() {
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

                {/* Statistics Cards */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Total Bicycles
                        </p>
                        <h2 className="mt-2 text-3xl font-bold text-blue-600">
                            120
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
                            85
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
                            25
                        </h2>
                        <p className="mt-2 text-xs text-gray-500">
                            Currently rented
                        </p>
                    </div>

                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Total Revenue
                        </p>
                        <h2 className="mt-2 text-3xl font-bold text-purple-600">
                            ₱12,500
                        </h2>
                        <p className="mt-2 text-xs text-gray-500">
                            Sample revenue
                        </p>
                    </div>

                </div>

                {/* Main Dashboard Content */}
                <div className="grid gap-6 lg:grid-cols-2">

                    {/* Recent Bike Trips */}
                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">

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
                                    <tr className="border-b dark:border-gray-700">
                                        <td className="p-3">BIKE-001</td>
                                        <td className="p-3">30 min</td>
                                        <td className="p-3">₱80</td>
                                        <td className="p-3">
                                            <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
                                                Completed
                                            </span>
                                        </td>
                                    </tr>

                                    <tr className="border-b dark:border-gray-700">
                                        <td className="p-3">BIKE-002</td>
                                        <td className="p-3">45 min</td>
                                        <td className="p-3">₱110</td>
                                        <td className="p-3">
                                            <span className="rounded-full bg-orange-100 px-3 py-1 text-xs text-orange-700">
                                                Active
                                            </span>
                                        </td>
                                    </tr>

                                    <tr>
                                        <td className="p-3">BIKE-003</td>
                                        <td className="p-3">20 min</td>
                                        <td className="p-3">₱60</td>
                                        <td className="p-3">
                                            <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
                                                Completed
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Bicycle Availability */}
                    <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">

                        <h2 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
                            Bicycle Availability
                        </h2>

                        <div className="space-y-5">

                            <div>
                                <div className="mb-2 flex justify-between text-sm">
                                    <span className="text-gray-600 dark:text-gray-300">
                                        Available
                                    </span>
                                    <span className="font-bold text-green-600">
                                        85
                                    </span>
                                </div>
                                <div className="h-3 rounded-full bg-gray-200 dark:bg-gray-700">
                                    <div className="h-3 w-[71%] rounded-full bg-green-500"></div>
                                </div>
                            </div>

                            <div>
                                <div className="mb-2 flex justify-between text-sm">
                                    <span className="text-gray-600 dark:text-gray-300">
                                        Rented
                                    </span>
                                    <span className="font-bold text-orange-500">
                                        25
                                    </span>
                                </div>
                                <div className="h-3 rounded-full bg-gray-200 dark:bg-gray-700">
                                    <div className="h-3 w-[21%] rounded-full bg-orange-500"></div>
                                </div>
                            </div>

                            <div>
                                <div className="mb-2 flex justify-between text-sm">
                                    <span className="text-gray-600 dark:text-gray-300">
                                        Maintenance
                                    </span>
                                    <span className="font-bold text-red-500">
                                        10
                                    </span>
                                </div>
                                <div className="h-3 rounded-full bg-gray-200 dark:bg-gray-700">
                                    <div className="h-3 w-[8%] rounded-full bg-red-500"></div>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>

                {/* Quick Information */}
                <div className="rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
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


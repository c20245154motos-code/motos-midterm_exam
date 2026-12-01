import { useForm } from '@inertiajs/react';
import { type FormEvent, type ReactNode, useState } from 'react';

const inputClassName =
    'w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-white';
const buttonClassName =
    'rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50';
const secondaryButtonClassName =
    'rounded-md border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800';
const dangerButtonClassName =
    'rounded-md border border-red-300 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950';

export type DashboardBicycle = {
    id: number;
    bike_code: string;
    status: string;
};

export type DashboardStation = {
    id: number;
    station_name: string;
    location: string;
};

export type DashboardUserCard = {
    id: number;
    card_id: string;
    user_id: number | null;
    balance: number | string;
};

export type DashboardUserOption = {
    id: number;
    name: string;
};

export type DashboardTrip = {
    id: number;
    bicycleId: number;
    bikeCode: string | null;
    userCardId: number;
    cardId: string | null;
    startStationId: number;
    startStationName: string | null;
    endStationName: string | null;
    duration: number | null;
    cost: number | string;
    unlockFee: number | string;
    minuteRate: number | string;
    isActive: boolean;
};

function ValidationErrors({ errors }: { errors: Record<string, string> }) {
    const messages = Object.values(errors).filter(Boolean);

    if (messages.length === 0) {
        return null;
    }

    return (
        <ul className="space-y-1 text-sm text-red-600" role="alert">
            {messages.map((message, index) => (
                <li key={`${message}-${index}`}>{message}</li>
            ))}
        </ul>
    );
}

function ManagerSection({
    id,
    title,
    children,
}: {
    id: string;
    title: string;
    children: ReactNode;
}) {
    return (
        <section
            className="scroll-mt-24 space-y-4 rounded-xl border bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900"
            id={id}
        >
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h2>
            {children}
        </section>
    );
}

export function BicycleManager({ bicycles }: { bicycles: DashboardBicycle[] }) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const createForm = useForm({ bike_code: '' });
    const editForm = useForm({ bike_code: '', status: 'available' });
    const deleteForm = useForm({});

    function createBicycle(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        createForm.post('/bicycles', {
            onSuccess: () => createForm.reset(),
        });
    }

    function editBicycle(bicycle: DashboardBicycle) {
        setEditingId(bicycle.id);
        editForm.setData({
            bike_code: bicycle.bike_code,
            status: bicycle.status,
        });
        editForm.clearErrors();
    }

    function updateBicycle(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (editingId === null) return;

        editForm.patch(`/bicycles/${editingId}`, {
            onSuccess: () => setEditingId(null),
        });
    }

    return (
        <ManagerSection id="bicycles" title="Bicycles">
            <form className="flex flex-wrap gap-2" onSubmit={createBicycle}>
                <input
                    aria-label="New bicycle code"
                    className={inputClassName}
                    onChange={(event) => createForm.setData('bike_code', event.target.value)}
                    placeholder="Bicycle code"
                    required
                    value={createForm.data.bike_code}
                />
                <button className={buttonClassName} disabled={createForm.processing} type="submit">
                    Add bicycle
                </button>
            </form>
            <ValidationErrors errors={createForm.errors} />
            <ValidationErrors errors={deleteForm.errors} />

            <div className="space-y-3">
                {bicycles.length === 0 && (
                    <p className="text-sm text-gray-500">No bicycles registered.</p>
                )}
                {bicycles.map((bicycle) => (
                    <div className="rounded-lg border p-3 dark:border-gray-700" key={bicycle.id}>
                        {editingId === bicycle.id ? (
                            <form className="grid gap-2 sm:grid-cols-[1fr_1fr_auto_auto]" onSubmit={updateBicycle}>
                                <input
                                    aria-label="Bicycle code"
                                    className={inputClassName}
                                    onChange={(event) => editForm.setData('bike_code', event.target.value)}
                                    required
                                    value={editForm.data.bike_code}
                                />
                                <select
                                    aria-label="Bicycle status"
                                    className={inputClassName}
                                    onChange={(event) => editForm.setData('status', event.target.value)}
                                    value={editForm.data.status}
                                >
                                    <option value="available">Available</option>
                                    <option value="in_use">In use</option>
                                    <option value="maintenance">Maintenance</option>
                                </select>
                                <button className={buttonClassName} disabled={editForm.processing} type="submit">
                                    Save
                                </button>
                                <button className={secondaryButtonClassName} onClick={() => setEditingId(null)} type="button">
                                    Cancel
                                </button>
                                <div className="sm:col-span-4">
                                    <ValidationErrors errors={editForm.errors} />
                                </div>
                            </form>
                        ) : (
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-sm text-gray-800 dark:text-gray-200">
                                    {bicycle.bike_code} · {bicycle.status.replace('_', ' ')}
                                </span>
                                <div className="flex gap-2">
                                    <button className={secondaryButtonClassName} onClick={() => editBicycle(bicycle)} type="button">
                                        Edit
                                    </button>
                                    <button
                                        className={dangerButtonClassName}
                                        disabled={deleteForm.processing}
                                        onClick={() => {
                                            if (window.confirm(`Delete bicycle ${bicycle.bike_code}?`)) {
                                                deleteForm.delete(`/bicycles/${bicycle.id}`);
                                            }
                                        }}
                                        type="button"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </ManagerSection>
    );
}

export function StationManager({ stations }: { stations: DashboardStation[] }) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const createForm = useForm({ station_name: '', location: '' });
    const editForm = useForm({ station_name: '', location: '' });
    const deleteForm = useForm({});

    function createStation(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        createForm.post('/stations', {
            onSuccess: () => createForm.reset(),
        });
    }

    function editStation(station: DashboardStation) {
        setEditingId(station.id);
        editForm.setData({
            station_name: station.station_name,
            location: station.location,
        });
        editForm.clearErrors();
    }

    function updateStation(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (editingId === null) return;

        editForm.patch(`/stations/${editingId}`, {
            onSuccess: () => setEditingId(null),
        });
    }

    return (
        <ManagerSection id="stations" title="Stations">
            <form className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]" onSubmit={createStation}>
                <input
                    aria-label="Station name"
                    className={inputClassName}
                    onChange={(event) => createForm.setData('station_name', event.target.value)}
                    placeholder="Station name"
                    required
                    value={createForm.data.station_name}
                />
                <input
                    aria-label="Station location"
                    className={inputClassName}
                    onChange={(event) => createForm.setData('location', event.target.value)}
                    placeholder="Location"
                    required
                    value={createForm.data.location}
                />
                <button className={buttonClassName} disabled={createForm.processing} type="submit">
                    Add station
                </button>
            </form>
            <ValidationErrors errors={createForm.errors} />
            <ValidationErrors errors={deleteForm.errors} />

            <div className="space-y-3">
                {stations.length === 0 && <p className="text-sm text-gray-500">No stations registered.</p>}
                {stations.map((station) => (
                    <div className="rounded-lg border p-3 dark:border-gray-700" key={station.id}>
                        {editingId === station.id ? (
                            <form className="grid gap-2 sm:grid-cols-[1fr_1fr_auto_auto]" onSubmit={updateStation}>
                                <input
                                    aria-label="Station name"
                                    className={inputClassName}
                                    onChange={(event) => editForm.setData('station_name', event.target.value)}
                                    required
                                    value={editForm.data.station_name}
                                />
                                <input
                                    aria-label="Station location"
                                    className={inputClassName}
                                    onChange={(event) => editForm.setData('location', event.target.value)}
                                    required
                                    value={editForm.data.location}
                                />
                                <button className={buttonClassName} disabled={editForm.processing} type="submit">
                                    Save
                                </button>
                                <button className={secondaryButtonClassName} onClick={() => setEditingId(null)} type="button">
                                    Cancel
                                </button>
                                <div className="sm:col-span-4">
                                    <ValidationErrors errors={editForm.errors} />
                                </div>
                            </form>
                        ) : (
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-sm text-gray-800 dark:text-gray-200">
                                    {station.station_name} · {station.location}
                                </span>
                                <div className="flex gap-2">
                                    <button className={secondaryButtonClassName} onClick={() => editStation(station)} type="button">
                                        Edit
                                    </button>
                                    <button
                                        className={dangerButtonClassName}
                                        disabled={deleteForm.processing}
                                        onClick={() => {
                                            if (window.confirm(`Delete station ${station.station_name}?`)) {
                                                deleteForm.delete(`/stations/${station.id}`);
                                            }
                                        }}
                                        type="button"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </ManagerSection>
    );
}

export function UserCardManager({
    cards,
    users,
}: {
    cards: DashboardUserCard[];
    users: DashboardUserOption[];
}) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const createForm = useForm({ card_id: '', user_id: '', balance: '0' });
    const editForm = useForm({ card_id: '', user_id: '', balance: '0' });
    const deleteForm = useForm({});

    function createCard(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        createForm.post('/user-cards', {
            onSuccess: () => createForm.reset(),
        });
    }

    function editCard(card: DashboardUserCard) {
        setEditingId(card.id);
        editForm.setData({
            card_id: card.card_id,
            user_id: card.user_id?.toString() ?? '',
            balance: card.balance.toString(),
        });
        editForm.clearErrors();
    }

    function updateCard(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (editingId === null) return;

        editForm.patch(`/user-cards/${editingId}`, {
            onSuccess: () => setEditingId(null),
        });
    }

    return (
        <ManagerSection id="user-cards" title="User Cards">
            <form className="grid gap-2 sm:grid-cols-2" onSubmit={createCard}>
                <input
                    aria-label="Card ID"
                    className={inputClassName}
                    onChange={(event) => createForm.setData('card_id', event.target.value)}
                    placeholder="Card ID"
                    required
                    value={createForm.data.card_id}
                />
                <select
                    aria-label="Card user"
                    className={inputClassName}
                    onChange={(event) => createForm.setData('user_id', event.target.value)}
                    value={createForm.data.user_id}
                >
                    <option value="">Unassigned user</option>
                    {users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
                </select>
                <input
                    aria-label="Card balance"
                    className={inputClassName}
                    min="0"
                    onChange={(event) => createForm.setData('balance', event.target.value)}
                    placeholder="Balance"
                    required
                    step="0.01"
                    type="number"
                    value={createForm.data.balance}
                />
                <button className={buttonClassName} disabled={createForm.processing} type="submit">
                    Add card
                </button>
            </form>
            <ValidationErrors errors={createForm.errors} />
            <ValidationErrors errors={deleteForm.errors} />

            <div className="space-y-3">
                {cards.length === 0 && <p className="text-sm text-gray-500">No user cards registered.</p>}
                {cards.map((card) => (
                    <div className="rounded-lg border p-3 dark:border-gray-700" key={card.id}>
                        {editingId === card.id ? (
                            <form className="grid gap-2 sm:grid-cols-2" onSubmit={updateCard}>
                                <input
                                    aria-label="Card ID"
                                    className={inputClassName}
                                    onChange={(event) => editForm.setData('card_id', event.target.value)}
                                    required
                                    value={editForm.data.card_id}
                                />
                                <select
                                    aria-label="Card user"
                                    className={inputClassName}
                                    onChange={(event) => editForm.setData('user_id', event.target.value)}
                                    value={editForm.data.user_id}
                                >
                                    <option value="">Unassigned user</option>
                                    {users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
                                </select>
                                <input
                                    aria-label="Card balance"
                                    className={inputClassName}
                                    min="0"
                                    onChange={(event) => editForm.setData('balance', event.target.value)}
                                    required
                                    step="0.01"
                                    type="number"
                                    value={editForm.data.balance}
                                />
                                <div className="flex gap-2">
                                    <button className={buttonClassName} disabled={editForm.processing} type="submit">
                                        Save
                                    </button>
                                    <button className={secondaryButtonClassName} onClick={() => setEditingId(null)} type="button">
                                        Cancel
                                    </button>
                                </div>
                                <div className="sm:col-span-2">
                                    <ValidationErrors errors={editForm.errors} />
                                </div>
                            </form>
                        ) : (
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-sm text-gray-800 dark:text-gray-200">
                                    {card.card_id} · {currencyFormatter.format(Number(card.balance))}
                                </span>
                                <div className="flex gap-2">
                                    <button className={secondaryButtonClassName} onClick={() => editCard(card)} type="button">
                                        Edit
                                    </button>
                                    <button
                                        className={dangerButtonClassName}
                                        disabled={deleteForm.processing}
                                        onClick={() => {
                                            if (window.confirm(`Delete card ${card.card_id}?`)) {
                                                deleteForm.delete(`/user-cards/${card.id}`);
                                            }
                                        }}
                                        type="button"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </ManagerSection>
    );
}

function TripRow({
    trip,
    stations,
}: {
    trip: DashboardTrip;
    stations: Pick<DashboardStation, 'id' | 'station_name'>[];
}) {
    const endForm = useForm({ end_station_id: '' });
    const deleteForm = useForm({});

    function endTrip(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        endForm.patch(`/bicycle-trips/${trip.id}`);
    }

    return (
        <div className="space-y-2 rounded-lg border p-3 dark:border-gray-700">
            <div className="flex flex-wrap justify-between gap-2 text-sm text-gray-800 dark:text-gray-200">
                <span>
                    {trip.bikeCode ?? 'Unknown bicycle'} · Card {trip.cardId ?? 'Unknown'}
                </span>
                <span>
                    {trip.isActive ? 'Active' : `${trip.duration ?? 0} min · ${currencyFormatter.format(Number(trip.cost))}`}
                </span>
            </div>
            <p className="text-xs text-gray-500">
                {trip.startStationName ?? 'Unknown station'}
                {trip.endStationName ? ` → ${trip.endStationName}` : ''}
            </p>
            {trip.isActive ? (
                <form className="flex flex-wrap gap-2" onSubmit={endTrip}>
                    <select
                        aria-label={`End station for trip ${trip.id}`}
                        className={inputClassName}
                        onChange={(event) => endForm.setData('end_station_id', event.target.value)}
                        required
                        value={endForm.data.end_station_id}
                    >
                        <option value="">Choose end station</option>
                        {stations.map((station) => <option key={station.id} value={station.id}>{station.station_name}</option>)}
                    </select>
                    <button className={buttonClassName} disabled={endForm.processing || stations.length === 0} type="submit">
                        End trip
                    </button>
                    <ValidationErrors errors={endForm.errors} />
                </form>
            ) : (
                <div>
                    <button
                        className={dangerButtonClassName}
                        disabled={deleteForm.processing}
                        onClick={() => {
                            if (window.confirm('Delete this completed trip?')) {
                                deleteForm.delete(`/bicycle-trips/${trip.id}`);
                            }
                        }}
                        type="button"
                    >
                        Delete trip
                    </button>
                    <ValidationErrors errors={deleteForm.errors} />
                </div>
            )}
        </div>
    );
}

const currencyFormatter = new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 2,
});

export function TripManager({
    trips,
    bicycles,
    stations,
    cards,
}: {
    trips: DashboardTrip[];
    bicycles: DashboardBicycle[];
    stations: DashboardStation[];
    cards: DashboardUserCard[];
}) {
    const form = useForm({
        user_card_id: '',
        bicycle_id: '',
        start_station_id: '',
        unlock_fee: '0',
        minute_rate: '0',
    });

    function startTrip(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/bicycle-trips', {
            onSuccess: () => form.reset('unlock_fee', 'minute_rate'),
        });
    }

    const availableBicycles = bicycles.filter((bicycle) => bicycle.status === 'available');

    return (
        <ManagerSection id="bike-trips" title="Bike Trips">
            <form className="grid gap-2 sm:grid-cols-2 xl:grid-cols-5" onSubmit={startTrip}>
                <select
                    aria-label="Rental card"
                    className={inputClassName}
                    onChange={(event) => form.setData('user_card_id', event.target.value)}
                    required
                    value={form.data.user_card_id}
                >
                    <option value="">Choose card</option>
                    {cards.map((card) => <option key={card.id} value={card.id}>{card.card_id}</option>)}
                </select>
                <select
                    aria-label="Rental bicycle"
                    className={inputClassName}
                    onChange={(event) => form.setData('bicycle_id', event.target.value)}
                    required
                    value={form.data.bicycle_id}
                >
                    <option value="">Choose available bicycle</option>
                    {availableBicycles.map((bicycle) => <option key={bicycle.id} value={bicycle.id}>{bicycle.bike_code}</option>)}
                </select>
                <select
                    aria-label="Starting station"
                    className={inputClassName}
                    onChange={(event) => form.setData('start_station_id', event.target.value)}
                    required
                    value={form.data.start_station_id}
                >
                    <option value="">Choose station</option>
                    {stations.map((station) => <option key={station.id} value={station.id}>{station.station_name}</option>)}
                </select>
                <input
                    aria-label="Unlock fee"
                    className={inputClassName}
                    min="0"
                    onChange={(event) => form.setData('unlock_fee', event.target.value)}
                    required
                    step="0.01"
                    type="number"
                    value={form.data.unlock_fee}
                />
                <input
                    aria-label="Per-minute rate"
                    className={inputClassName}
                    min="0"
                    onChange={(event) => form.setData('minute_rate', event.target.value)}
                    required
                    step="0.01"
                    type="number"
                    value={form.data.minute_rate}
                />
                <button
                    className={buttonClassName}
                    disabled={form.processing || availableBicycles.length === 0 || stations.length === 0 || cards.length === 0}
                    type="submit"
                >
                    Start trip
                </button>
            </form>
            <ValidationErrors errors={form.errors} />

            <div className="space-y-3">
                {trips.length === 0 && <p className="text-sm text-gray-500">No trips recorded.</p>}
                {trips.map((trip) => (
                    <TripRow key={trip.id} stations={stations} trip={trip} />
                ))}
            </div>
        </ManagerSection>
    );
}

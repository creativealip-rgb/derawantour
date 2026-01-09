// Services Data
export const services = [
    {
        id: 'cottage',
        name: 'Cottage & Penginapan',
        icon: 'home',
        description: 'Berbagai pilihan cottage dan penginapan di Pulau Derawan dengan fasilitas lengkap.',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80'
    },
    {
        id: 'speedboat',
        name: 'Sewa Speed Boat',
        icon: 'ship',
        description: 'Speed boat private untuk island hopping dengan berbagai kapasitas.',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80'
    },
    {
        id: 'reguler-boat',
        name: 'Reguler Speed Boat',
        icon: 'calendar',
        description: 'Jadwal boat reguler dari Tanjung Batu ke Pulau Derawan.',
        image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=800&q=80'
    },
    {
        id: 'car-rental',
        name: 'Sewa Mobil',
        icon: 'car',
        description: 'Penjemputan dari Bandara Berau/Tarakan ke pelabuhan.',
        image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80'
    },
    {
        id: 'resort',
        name: 'Resort Island',
        icon: 'star',
        description: 'Resort mewah di Maratua untuk pengalaman liburan premium.',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80'
    }
];

export const speedBoats = [
    {
        id: 'boat-small',
        name: 'Speed Boat 40 HP',
        capacity: '4-6 orang',
        engine: '40 HP',
        price: 1500000,
        priceUnit: 'per hari',
        coverage: ['Derawan', 'Kakaban', 'Sangalaki']
    },
    {
        id: 'boat-medium',
        name: 'Speed Boat 85 HP',
        capacity: '8-10 orang',
        engine: '85 HP',
        price: 2500000,
        priceUnit: 'per hari',
        coverage: ['Derawan', 'Kakaban', 'Sangalaki', 'Maratua']
    },
    {
        id: 'boat-large',
        name: 'Speed Boat 200 HP',
        capacity: '12-15 orang',
        engine: '200 HP',
        price: 3500000,
        priceUnit: 'per hari',
        coverage: ['Derawan', 'Kakaban', 'Sangalaki', 'Maratua', 'Whale Shark Point']
    }
];

export const carRentals = [
    {
        id: 'car-avanza',
        name: 'Toyota Avanza',
        capacity: '6 orang',
        price: 400000,
        route: 'Bandara Berau - Tanjung Batu'
    },
    {
        id: 'car-innova',
        name: 'Toyota Innova',
        capacity: '6 orang',
        price: 500000,
        route: 'Bandara Berau - Tanjung Batu'
    },
    {
        id: 'car-hiace',
        name: 'Toyota Hiace',
        capacity: '12 orang',
        price: 800000,
        route: 'Bandara Berau - Tanjung Batu'
    }
];

export const cottages = [
    {
        id: 'cottage-standart',
        name: 'Standart Cottage',
        rating: 3,
        price: 350000,
        priceUnit: 'per malam',
        features: ['AC', 'Kamar mandi dalam', 'Kasur double'],
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80'
    },
    {
        id: 'cottage-reza',
        name: 'Reza Cottage',
        rating: 4,
        price: 500000,
        priceUnit: 'per malam',
        features: ['AC', 'Hot shower', 'View laut', 'Balkon', 'WiFi'],
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80'
    },
    {
        id: 'cottage-alfit',
        name: 'Alfit Cottage',
        rating: 5,
        price: 650000,
        priceUnit: 'per malam',
        features: ['AC', 'Hot shower', 'View laut 180°', 'Private balkon', 'WiFi', 'TV', 'Mini bar'],
        image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80'
    }
];

export const regulerBoatSchedule = [
    { departure: '08:00', from: 'Tanjung Batu', to: 'Pulau Derawan', price: 150000 },
    { departure: '10:00', from: 'Tanjung Batu', to: 'Pulau Derawan', price: 150000 },
    { departure: '13:00', from: 'Tanjung Batu', to: 'Pulau Derawan', price: 150000 },
    { departure: '09:00', from: 'Pulau Derawan', to: 'Tanjung Batu', price: 150000 },
    { departure: '12:00', from: 'Pulau Derawan', to: 'Tanjung Batu', price: 150000 },
    { departure: '15:00', from: 'Pulau Derawan', to: 'Tanjung Batu', price: 150000 }
];

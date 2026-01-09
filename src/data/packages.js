// Tour Packages Data
export const openTripPackages = [
    {
        id: 'open-trip-3d2n',
        name: 'Open Trip Derawan 3H2M',
        duration: '3 Hari 2 Malam',
        description: 'Paket hemat untuk menjelajahi keindahan Kepulauan Derawan. Cocok untuk solo traveler atau group kecil.',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
        highlights: ['Pulau Derawan', 'Pulau Kakaban', 'Pulau Sangalaki', 'Labuan Cermin'],
        includes: [
            'Penginapan 2 malam di cottage',
            'Makan 3x sehari',
            'Speed boat selama tour',
            'Alat snorkeling',
            'Dokumentasi underwater',
            'Guide lokal',
            'Tiket masuk wisata'
        ],
        prices: [
            { pax: '2 orang', price: 2850000 },
            { pax: '3-4 orang', price: 2650000 },
            { pax: '5-6 orang', price: 2450000 },
            { pax: '7-10 orang', price: 2250000 }
        ],
        itinerary: [
            { day: 1, title: 'Kedatangan & Pulau Derawan', activities: ['Penjemputan di Bandara/Pelabuhan', 'Transfer ke Pulau Derawan', 'Check-in cottage', 'Free explore Pulau Derawan', 'Sunset di dermaga'] },
            { day: 2, title: 'Hopping Island', activities: ['Sarapan pagi', 'Berangkat ke Pulau Kakaban (Danau Ubur-ubur)', 'Snorkeling di Pulau Maratua', 'Makan siang', 'Pulau Sangalaki (Penyu & Manta Ray)', 'Kembali ke cottage'] },
            { day: 3, title: 'Labuan Cermin & Kepulangan', activities: ['Sarapan pagi', 'Check-out', 'Labuan Cermin (Danau Dua Rasa)', 'Makan siang', 'Transfer ke Bandara/Pelabuhan'] }
        ]
    },
    {
        id: 'open-trip-4d3n',
        name: 'Open Trip Derawan 4H3M',
        duration: '4 Hari 3 Malam',
        description: 'Paket lengkap untuk pengalaman maksimal di Kepulauan Derawan termasuk hunting Whale Shark.',
        image: 'https://images.unsplash.com/photo-1682687982501-1e58ab814714?w=800&q=80',
        highlights: ['Whale Shark', 'Pulau Derawan', 'Pulau Kakaban', 'Pulau Maratua', 'Labuan Cermin'],
        includes: [
            'Penginapan 3 malam di cottage',
            'Makan 3x sehari',
            'Speed boat selama tour',
            'Alat snorkeling',
            'Dokumentasi underwater + drone',
            'Guide lokal berpengalaman',
            'Tiket masuk wisata',
            'Whale Shark hunting'
        ],
        prices: [
            { pax: '2 orang', price: 3850000 },
            { pax: '3-4 orang', price: 3550000 },
            { pax: '5-6 orang', price: 3250000 },
            { pax: '7-10 orang', price: 2950000 }
        ],
        itinerary: [
            { day: 1, title: 'Kedatangan', activities: ['Penjemputan di Bandara/Pelabuhan', 'Transfer ke Pulau Derawan', 'Check-in cottage', 'Free explore', 'Welcome dinner'] },
            { day: 2, title: 'Whale Shark Hunting', activities: ['Sarapan pagi', 'Berangkat pagi ke spot Whale Shark', 'Swimming with Whale Shark', 'Makan siang', 'Explore Pulau Maratua', 'Kembali ke cottage'] },
            { day: 3, title: 'Hopping Island', activities: ['Sarapan pagi', 'Pulau Kakaban (Danau Ubur-ubur)', 'Snorkeling di Maratua', 'Pulau Sangalaki', 'Sunset hunting'] },
            { day: 4, title: 'Labuan Cermin & Kepulangan', activities: ['Sarapan pagi', 'Check-out', 'Labuan Cermin', 'Makan siang', 'Transfer ke Bandara'] }
        ]
    }
];

export const privateDerawan = [
    {
        id: 'private-standart',
        name: 'Private Trip - Standart Cottage',
        cottage: 'Standart Cottage',
        description: 'Paket private dengan penginapan cottage standar yang nyaman dan bersih.',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
        features: ['AC', 'Kamar mandi dalam', 'Kasur nyaman', 'Teras'],
        prices: [
            { pax: '2 orang', price: 2950000 },
            { pax: '3-4 orang', price: 2750000 },
            { pax: '5-6 orang', price: 2550000 }
        ]
    },
    {
        id: 'private-reza',
        name: 'Private Trip - Reza Cottage',
        cottage: 'Reza Cottage',
        description: 'Cottage dengan view laut yang indah dan fasilitas lebih lengkap.',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
        features: ['AC', 'Hot shower', 'View laut langsung', 'Balkon', 'WiFi'],
        prices: [
            { pax: '2 orang', price: 3250000 },
            { pax: '3-4 orang', price: 3050000 },
            { pax: '5-6 orang', price: 2850000 }
        ]
    },
    {
        id: 'private-alfit',
        name: 'Private Trip - Alfit Cottage',
        cottage: 'Alfit Cottage',
        description: 'Cottage premium dengan lokasi strategis dan fasilitas terbaik di Derawan.',
        image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80',
        features: ['AC', 'Hot shower', 'View laut 180°', 'Private balkon', 'WiFi', 'TV'],
        prices: [
            { pax: '2 orang', price: 3550000 },
            { pax: '3-4 orang', price: 3350000 },
            { pax: '5-6 orang', price: 3150000 }
        ]
    }
];

export const privateMaratua = [
    {
        id: 'maratua-paradise',
        name: 'Maratua Paradise Resort',
        type: 'Resort',
        description: 'Resort mewah di Pulau Maratua dengan fasilitas bintang 4 dan pemandangan laut yang spektakuler.',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
        features: ['Private beach', 'Restaurant', 'Diving center', 'Spa', 'Infinity pool', 'Water villa'],
        prices: [
            { pax: '2 orang', price: 5500000 },
            { pax: '3-4 orang', price: 5000000 }
        ]
    },
    {
        id: 'arasatu-maratua',
        name: 'Arasatu Maratua',
        type: 'Boutique Resort',
        description: 'Boutique resort eksklusif dengan konsep eco-friendly dan pengalaman autentik.',
        image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80',
        features: ['Eco-resort', 'Organic restaurant', 'Kayak', 'Snorkeling gear', 'Sunset deck', 'Library'],
        prices: [
            { pax: '2 orang', price: 4800000 },
            { pax: '3-4 orang', price: 4500000 }
        ]
    }
];

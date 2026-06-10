require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json()); 
app.use(express.static(path.join(__dirname, 'public'))); 

if (!process.env.MONGODB_URI) {
    console.error("❌ CRITICAL ERROR: MONGODB_URI is not defined in your .env file!");
    process.exit(1);
}

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB Database successfully!'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

const propertySchema = new mongoose.Schema({
    id: String,
    name: String,
    location: String,
    rating: Number,
    reviewCount: Number,
    shortDesc: String,
    longDesc: String,
    img: String,
    images: [String],
    amenities: [String],
    reviews: [{ name: String, text: String, rating: Number }]
});

const bookingSchema = new mongoose.Schema({
    property: String,
    location: String,
    date: String,
    userEmail: String,
    userName: String,
    status: { type: String, default: 'Pending HR Approval' },
    createdAt: { type: Date, default: Date.now }
});

const Property = mongoose.model('Property', propertySchema);
const Booking = mongoose.model('Booking', bookingSchema);

async function seedDatabase() {
    try {
        const count = await Property.countDocuments();
        if (count === 0) {
            console.log("🌱 Database is empty. Seeding initial resorts...");
            const initialResorts = [
                {
                    id: 'r1', name: 'Walwhan Lake Retreat', location: 'Lonavala, MH', rating: 4.9, reviewCount: 124,
                    shortDesc: 'A serene corporate retreat overlooking the historic Walwhan Dam.',
                    longDesc: 'Experience the ultimate executive getaway at the Walwhan Lake Retreat. Featuring sprawling manicured lawns and state-of-the-art conference facilities, this property is engineered for high-level corporate offsites and premium employee vacations. Professional amenities include a 12-seat executive boardroom with Cisco telepresence, a 24/7 dedicated concierge, enterprise-grade fiber Wi-Fi, and a private dining area serving custom-catered corporate menus.',
                    img: 'https://images.unsplash.com/photo-1623062835974-9f688e146740?auto=format&fit=crop&q=80&w=1200',
                    images: [
                        'https://images.unsplash.com/photo-1623062835974-9f688e146740?auto=format&fit=crop&q=80&w=1200',
                        'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&q=80&w=800',
                        'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&q=80&w=800'
                    ],
                    amenities: ['🛏️ 4 Bedrooms', '👥 8 Guests', '👔 Executive Boardroom', '📶 Fiber Wi-Fi', '🏊 Private Pool', '🍽️ Corporate Catering'],
                    reviews: [{ name: 'Amit K.', text: 'Absolutely brilliant stay. The boardroom was perfect for our strategy meeting.', rating: 5 }]
                },
                {
                    id: 'r2', name: 'Mulshi Eco Guest House', location: 'Mulshi, MH', rating: 4.8, reviewCount: 210,
                    shortDesc: 'LEED-certified eco-retreat at the Mulshi catchment area for team building.',
                    longDesc: 'Built with rigorous corporate sustainability in mind, the Mulshi Eco Guest House offers a perfect blend of modern executive comfort and natural immersion. Nestled deep in the forest near the catchment area, this LEED-certified facility boasts solar-powered climate control, carbon-neutral meeting spaces, outdoor team-building obstacle courses, and a farm-to-table corporate dining experience.',
                    img: 'https://images.unsplash.com/photo-1605556209845-a96860d5b7bc?auto=format&fit=crop&q=80&w=1200',
                    images: [
                        'https://images.unsplash.com/photo-1605556209845-a96860d5b7bc?auto=format&fit=crop&q=80&w=1200',
                        'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=800',
                        'https://images.unsplash.com/photo-1545042746-880620a2334f?auto=format&fit=crop&q=80&w=800'
                    ],
                    amenities: ['🛏️ 5 Bedrooms', '👥 10 Guests', '🌲 Team Building', '☀️ LEED Certified', '🥗 Organic Dining', '🔥 Fire Pit'],
                    reviews: [{ name: 'Rohan D.', text: 'A truly peaceful escape. The sustainability initiatives align perfectly with our CSR goals.', rating: 5 }]
                },
                {
                    id: 'r3', name: 'Bhivpuri Nature Estate', location: 'Karjat, MH', rating: 4.7, reviewCount: 89,
                    shortDesc: 'Highly secure Western Ghats estate with wellness facilities and private pool.',
                    longDesc: 'The Bhivpuri Nature Estate is designed for executive wellness and privacy. Located at the foothills of the Sahyadris, the estate operates within a high-security perimeter. Beyond guided treks to nearby waterfalls, the facility offers a dedicated corporate wellness center, an outdoor amphitheater for informal presentations, and a temperature-controlled pool for post-meeting relaxation.',
                    img: 'https://images.unsplash.com/photo-1625505826533-5c80aca7d157?auto=format&fit=crop&q=80&w=1200',
                    images: [
                        'https://images.unsplash.com/photo-1625505826533-5c80aca7d157?auto=format&fit=crop&q=80&w=1200',
                        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800',
                        'https://images.unsplash.com/photo-1538060320847-ec2b0058e079?auto=format&fit=crop&q=80&w=800'
                    ],
                    amenities: ['🛏️ 3 Bedrooms', '👥 6 Guests', '🛡️ High Security', '🧘 Wellness Center', '🏊 Temperature Pool', '🎭 Amphitheater'],
                    reviews: [{ name: 'Karan M.', text: 'Unmatched privacy and security. The wellness amenities were exceptional.', rating: 5 }]
                },
                {
                    id: 'r4', name: 'Maithon Lakeside Villa', location: 'Maithon, JH', rating: 4.6, reviewCount: 65,
                    shortDesc: 'VIP lakeside villa offering secure access near the Maithon Power Station.',
                    longDesc: 'Overlooking the vast expanse of the Maithon Dam reservoir, this VIP villa offers a spectacular vantage point for sunrises and sunsets. Designed for visiting dignitaries and senior executives overseeing the nearby Power Station, the property features secure document vaults, private motorized watercraft access for discreet transit, and a soundproofed executive lounge.',
                    img: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=1200',
                    images: [
                        'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=1200',
                        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800',
                        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800'
                    ],
                    amenities: ['🛏️ 2 VIP Suites', '👥 4 Guests', '🚤 Private Transit', '🔒 Secure Vaults', '🛋️ Exec Lounge', '📶 Wi-Fi'],
                    reviews: [{ name: 'Sanjay B.', text: 'Perfect base for site visits. Highly professional and discreet staff.', rating: 5 }]
                },
                {
                    id: 'r5', name: 'Coastal Transit House', location: 'Trombay, MH', rating: 4.5, reviewCount: 156,
                    shortDesc: 'Premium urban transit accommodation featuring biometric access and meeting pods.',
                    longDesc: 'Designed primarily for executives on short official visits to the Trombay facility, the Coastal Transit House provides unmatched corporate convenience. It features biometric room access, soundproofed meeting pods for confidential calls, dry-cleaning services, and N+1 redundant power backup to ensure absolute business continuity. Though business-focused, the coastal view offers a relaxing backdrop.',
                    img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200',
                    images: [
                        'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200',
                        'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800',
                        'https://images.unsplash.com/photo-1497362943212-0738d8f07504?auto=format&fit=crop&q=80&w=800'
                    ],
                    amenities: ['🛏️ 1 Bedroom', '👥 2 Guests', '👁️ Biometric Access', '🎙️ Meeting Pods', '⚡ Power Backup', '👔 Dry-Cleaning'],
                    reviews: [{ name: 'Vikram S.', text: 'Highly efficient setup for business travelers. The meeting pods are a great addition.', rating: 5 }]
                },
                {
                    id: 'r6', name: 'Bhira Valley Resort', location: 'Bhira, MH', rating: 4.9, reviewCount: 112,
                    shortDesc: 'Corporate wilderness training facility with luxury glamping and satellite redundancy.',
                    longDesc: 'The Bhira Valley Resort is the ultimate destination for executive wilderness training and dynamic team building. Situated right next to the Kundalika river, guests have access to white-water rafting under the guidance of certified professional trainers. The resort features luxury corporate glamping pods, satellite internet redundancy for off-grid connectivity, and a dedicated outdoor amphitheater.',
                    img: 'https://images.unsplash.com/photo-1610056166446-512c1800f7de?auto=format&fit=crop&q=80&w=1200',
                    images: [
                        'https://images.unsplash.com/photo-1610056166446-512c1800f7de?auto=format&fit=crop&q=80&w=1200',
                        'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=800',
                        'https://images.unsplash.com/photo-1533633020615-388bd0e6c5ac?auto=format&fit=crop&q=80&w=800'
                    ],
                    amenities: ['🛏️ 4 Luxury Pods', '👥 8 Guests', '📡 Satellite Web', '🛶 Guided Rafting', '🧗 Team Training', '🔥 Campfire'],
                    reviews: [{ name: 'Neha G.', text: 'The guided team training was exhilarating! The luxury pods are very well equipped.', rating: 5 }]
                }
            ];
            await Property.insertMany(initialResorts);
            console.log("✅ Database seeded successfully!");
        }
    } catch (err) {
        console.error("❌ Seeding error:", err);
    }
}
mongoose.connection.once('open', () => seedDatabase());

const verificationSessions = {}; 

app.post('/api/auth/start', (req, res) => {
    const { email, name, mode } = req.body;
    
    if (!email) return res.status(400).json({ error: 'Email address is required.' });
    

    let role = 'user';
    if (email === 'admin@tatapower.com') {
        role = 'admin';
    } else if (email.includes('admin')) {

        return res.status(403).json({ error: 'Unauthorized email domain. Please use your standard employee email.' });
    }

    const otpCode = Math.floor(1000 + Math.random() * 9000).toString();
    
    verificationSessions[email] = {
        email,
        name: name || email.split('@')[0],
        role,
        otpCode,
        expires: Date.now() + 300000 
    };

    console.log(`\n📧 [EMAIL SYSTEM] Sent to ${email} -> Verification Code: ${otpCode}\n`);

    res.json({ message: 'Verification required', email: email });
});

app.post('/api/auth/verify', (req, res) => {
    const { email, code, isPushApproval } = req.body;
    const session = verificationSessions[email];

    if (!session || Date.now() > session.expires) {
        return res.status(400).json({ error: 'Session expired or invalid. Please try logging in again.' });
    }

    if (isPushApproval || session.otpCode === code) {
        delete verificationSessions[email]; // Clear session for security after success
        res.json({ 
            message: 'Verified successfully', 
            user: { email: session.email, name: session.name, role: session.role } 
        });
    } else {
        res.status(401).json({ error: 'Incorrect verification code. Please try again.' });
    }
});


app.get('/api/properties', async (req, res) => {
    try {
        const properties = await Property.find();
        res.json(properties);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch properties.' });
    }
});

app.get('/api/bookings', async (req, res) => {
    try {
        const { email, role } = req.query;
        let bookings;
        
        if (role === 'admin') {
            bookings = await Booking.find().sort({ createdAt: -1 }); 
        } else {
            bookings = await Booking.find({ userEmail: email }).sort({ createdAt: -1 });
        }
        
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch bookings.' });
    }
});

app.post('/api/bookings', async (req, res) => {
    try {
        const { propertyName, location, date, userEmail, userName } = req.body;
        
        if(!propertyName || !date || !userEmail) {
            return res.status(400).json({ error: 'Missing required booking parameters.' });
        }

        const newBooking = new Booking({
            property: propertyName,
            location: location,
            date: date,
            userEmail: userEmail,
            userName: userName,
            status: 'Pending HR Approval'
        });
        
        await newBooking.save();
        res.status(201).json(newBooking);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create booking.' });
    }
});

app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`\n🚀 Server is running on port ${PORT}`);
    console.log(`🌐 Application accessible at http://localhost:${PORT}`);
});
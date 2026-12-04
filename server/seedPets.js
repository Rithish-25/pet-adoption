const dotenv = require('dotenv');
const mongoose = require('mongoose');
const User = require('./models/User.jsx');
const Pet = require('./models/Pet.jsx');

dotenv.config();

const SAMPLE_PETS = [
  {
    name: 'Luna',
    species: 'Dog',
    breed: 'Golden Retriever',
    age: '2 years',
    gender: 'Female',
    size: 'Large',
    description: 'Gentle, playful, and amazing with families. Luna loves long walks, fetch, and belly rubs.',
    location: 'Chennai',
    imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&h=400&fit=crop',
    status: 'Available'
  },
  {
    name: 'Max',
    species: 'Dog',
    breed: 'Labrador Retriever',
    age: '3 years',
    gender: 'Male',
    size: 'Large',
    description: 'Friendly and energetic Labrador who gets along great with kids and other dogs.',
    location: 'Bangalore',
    imageUrl: 'https://images.unsplash.com/photo-1546527868-ccb7ee7dfa6a?w=600&h=400&fit=crop',
    status: 'Available'
  },
  {
    name: 'Rocky',
    species: 'Dog',
    breed: 'German Shepherd',
    age: '2 years',
    gender: 'Male',
    size: 'Large',
    description: 'Loyal, intelligent, and already house-trained. Rocky loves outdoor adventures.',
    location: 'Hyderabad',
    imageUrl: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=600&h=400&fit=crop',
    status: 'Available'
  },
  {
    name: 'Koda',
    species: 'Dog',
    breed: 'Siberian Husky',
    age: '1 year',
    gender: 'Male',
    size: 'Medium',
    description: 'Playful and affectionate Husky with bright eyes and lots of puppy energy.',
    location: 'Pune',
    imageUrl: 'https://images.unsplash.com/photo-1547407139-3c921a66005c?w=600&h=400&fit=crop',
    status: 'Available'
  },
  {
    name: 'Milo',
    species: 'Cat',
    breed: 'Tabby Cat',
    age: '1 year',
    gender: 'Male',
    size: 'Small',
    description: 'Curious and cuddly tabby who enjoys sunny window naps and quiet evenings on the couch.',
    location: 'Bangalore',
    imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&h=400&fit=crop',
    status: 'Available'
  },
  {
    name: 'Cleo',
    species: 'Cat',
    breed: 'Siamese',
    age: '2 years',
    gender: 'Female',
    size: 'Small',
    description: 'Vocal, affectionate Siamese cat who loves interactive feather toys and cozy blankets.',
    location: 'Chennai',
    imageUrl: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=600&h=400&fit=crop',
    status: 'Available'
  },
  {
    name: 'Snowball',
    species: 'Rabbit',
    breed: 'Holland Lop',
    age: '1 year',
    gender: 'Female',
    size: 'Small',
    description: 'Calm, litter-trained bunny who loves fresh leafy greens and gentle head scratches.',
    location: 'Coimbatore',
    imageUrl: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=600&h=400&fit=crop',
    status: 'Available'
  },
  {
    name: 'Kiwi',
    species: 'Bird',
    breed: 'Parakeet',
    age: '1 year',
    gender: 'Female',
    size: 'Small',
    description: 'Cheerful and social parakeet that loves whistling along to morning music.',
    location: 'Mumbai',
    imageUrl: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600&h=400&fit=crop',
    status: 'Available'
  }
];

async function seedPets() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB:', mongoose.connection.name);

    let owner = await User.findOne({ role: 'petowner' });
    if (!owner) {
      owner = await User.create({
        username: 'PetAdoptShelter',
        email: 'shelter@petadopt.com',
        password: 'Password123!',
        role: 'petowner',
        isEmailVerified: true
      });
      console.log('Created demo pet owner:', owner.email);
    }

    const existingCount = await Pet.countDocuments();
    if (existingCount > 0) {
      console.log(`Database already has ${existingCount} pets. Skipping seed.`);
      process.exit(0);
    }

    const docs = SAMPLE_PETS.map((pet) => ({
      ...pet,
      owner: owner._id
    }));

    const inserted = await Pet.insertMany(docs);
    console.log(`Inserted ${inserted.length} sample pets into ${mongoose.connection.name}.`);
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
}

seedPets();

import { User } from '../backend/src/models/user';
import { Post } from '../backend/src/models/post';
import { Page } from '../backend/src/models/page';

async function seedDatabase() {
    // Create sample users
    const user1 = new User({ username: 'admin', password: 'admin123', email: 'admin@example.com' });
    const user2 = new User({ username: 'editor', password: 'editor123', email: 'editor@example.com' });

    await user1.save();
    await user2.save();

    // Create sample posts
    const post1 = new Post({ title: 'First Post', content: 'This is the content of the first post.', author: user1._id });
    const post2 = new Post({ title: 'Second Post', content: 'This is the content of the second post.', author: user2._id });

    await post1.save();
    await post2.save();

    // Create sample pages
    const page1 = new Page({ title: 'About Us', content: 'This is the about us page content.' });
    const page2 = new Page({ title: 'Contact', content: 'This is the contact page content.' });

    await page1.save();
    await page2.save();

    console.log('Database seeded successfully!');
}

seedDatabase().catch(err => {
    console.error('Error seeding database:', err);
});
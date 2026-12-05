const { createBlog } = require('../db/blogQueries')
const { createUser } = require('../db/userQueries')
const { hashPassword } = require('../utils/passwordUtils')
const adminUsername = process.env.ADMIN_USERNAME || 'admin'
const adminPassword = process.env.ADMIN_PASSWORD || 'admin123'
const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com'
const adminName = process.env.ADMIN_NAME || 'Admin User'

const seedDb = async () => {
    // Passwörter hashen
    const hashedAdminPw = await hashPassword(adminPassword);
    const hashedUserPw = await hashPassword('user123');

    // Admin User
    const admin = await createUser(
        adminUsername,
        adminName,
        adminEmail,
        hashedAdminPw,
        "admin"
    );

    // Regular User
    await createUser(
        "testuser",
        "Test User",
        "user@example.com",
        hashedUserPw,
        "user"
    );

    // Blog
    await createBlog(
        "Building nexum",
        "nexum is the freelance marketplace I am building so payment does not depend on a handshake. A client creates a project, splits the work into milestones, and funds escrow before anyone starts. A freelancer is either invited to a private project or applies on the public job board. Each delivery is submitted against a milestone, and that slice of the budget is released only after the client approves it. If the two sides disagree, an arbiter can resolve the dispute instead of the funds sitting in limbo. The live app already runs that loop: auth and roles, projects and milestones, invites and applications, simulated escrow, file uploads, notifications, profiles, reviews, and an activity timeline. The stack is React, TypeScript, Node.js, Express, Prisma, and PostgreSQL. The next step replaces the simulated payout with an escrow contract on an Ethereum L2 testnet, so the same approve-then-pay rule holds on-chain. You can try it at https://nexum-gamma.vercel.app and read the code at https://github.com/thuisdev/nexum.",
        "A freelance marketplace where each milestone is funded up front and paid only after the client approves the work.",
        "",
        admin[0].user_id
    );

    console.log("✅ Database seeded successfully!")
    console.log(`Admin user: ${adminUsername}`)
    console.log("Regular user: testuser / user123")
}

seedDb();
const { pool } = require('../db/dbconn')

// Clears blog image values that are not real URLs (for example the preview
// sentence stored on "Building nexum") and leftover stock-photo URLs.
const fixBlogImages = async () => {
    const result = await pool.query(`
        UPDATE Blog
        SET blog_img_src = ''
        WHERE blog_img_src ILIKE '%picsum.photos%'
           OR (
             COALESCE(blog_img_src, '') <> ''
             AND blog_img_src NOT ILIKE 'http://%'
             AND blog_img_src NOT ILIKE 'https://%'
             AND blog_img_src NOT LIKE '/%'
             AND blog_img_src NOT LIKE 'data:image/%'
           )
        RETURNING blog_id, title
    `)

    console.log(`Updated ${result.rowCount} blog image${result.rowCount === 1 ? '' : 's'}.`)
    result.rows.forEach((row) => {
        console.log(`- ${row.blog_id}: ${row.title}`)
    })
    await pool.end()
}

fixBlogImages().catch((error) => {
    console.error(error)
    process.exit(1)
})

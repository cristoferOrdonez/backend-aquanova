require('dotenv').config();
const db = require('./src/config/db');

async function test() {
    let query = `
        SELECT 
            b.id AS block_id, b.code AS block_code, b.geom_path AS block_geom, b.label_position,
            l.id AS lot_id, l.number, l.number AS display_id, l.status, l.property_state, l.water_meter_code, l.cadastral_id,
            l.area_m2, l.svg_path, l.centroid, l.version,
            n.metadata AS neighborhood_metadata
        FROM blocks b
        INNER JOIN neighborhoods n ON b.neighborhood_id = n.id AND n.is_active = 1
        LEFT JOIN lots l ON b.id = l.block_id AND (l.status IS NULL OR l.status != 'inactive')
        WHERE b.neighborhood_id = '63ba112b-3ab3-4b5d-8e88-e8eadc9bc5b9'
    `;
    try {
        const [rows] = await db.execute(query, []);
        console.log("Success! Rows:", rows.length);
    } catch(e) {
        console.error("DB Error:", e);
    }
    process.exit();
}

test();

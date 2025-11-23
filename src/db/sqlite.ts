import SQLite from 'react-native-sqlite-storage';

// Enable debug mode (optional during dev)
SQLite.enablePromise(true);

export const getDBConnection = async () => {
  try {
    const db = await SQLite.openDatabase({ name: 'shareify.db', location: 'default' });
    console.log('✅ Database connected');
    return db;
  } catch (error) {
    console.error('❌ Database connection error: ', error);
    throw error;
  }
};

export const createTable = async (db: SQLite.SQLiteDatabase) => {
  const query = `
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `;
  // if()
  await db.executeSql(query);
  console.log('🧱 Table ready');
};

export const insertItem = async (db: SQLite.SQLiteDatabase, name: string) => {
  const insertQuery = `INSERT INTO items (name) VALUES (?);`;
  await db.executeSql(insertQuery, [name]);
  console.log('📦 Item inserted');
};

export const getItems = async (db: SQLite.SQLiteDatabase) => {
  const results = await db.executeSql('SELECT * FROM items;');
  const items: any[] = [];
  results.forEach(result => {
    for (let i = 0; i < result.rows.length; i++) {
      items.push(result.rows.item(i));
    }
  });
  return items;
};

export const deleteItem = async(db: SQLite.SQLiteDatabase, items:any)=>{
  
}
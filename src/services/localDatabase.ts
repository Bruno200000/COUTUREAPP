import * as SQLite from 'expo-sqlite';

let dbInstance: SQLite.SQLiteDatabase | null = null;

export const getDatabase = async (): Promise<SQLite.SQLiteDatabase> => {
  if (!dbInstance) {
    dbInstance = await SQLite.openDatabaseAsync('tailorpro.db');
  }
  return dbInstance;
};

// Initialisation de la base de données locale
export const initializeDatabase = async (): Promise<void> => {
  const db = await getDatabase();
  
  // Table des clients
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      address TEXT,
      gender TEXT CHECK(gender IN ('Homme', 'Femme', 'Autre')) NOT NULL,
      notes TEXT
    );
  `);

  // Table des modèles de mesures
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS templates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      fields TEXT NOT NULL -- Liste des champs stockée en chaîne JSON (ex: '["Épaule", "Manches"]')
    );
  `);

  // Table des mesures des clients
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS measurements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id INTEGER NOT NULL,
      template_id INTEGER,
      values_json TEXT NOT NULL, -- Objet clé-valeur au format JSON (ex: '{"Épaule": "44", "Poitrine": "96"}')
      FOREIGN KEY (customer_id) REFERENCES customers (id) ON DELETE CASCADE,
      FOREIGN KEY (template_id) REFERENCES templates (id) ON DELETE SET NULL
    );
  `);

  // Table des commandes
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id INTEGER NOT NULL,
      clothing_type TEXT NOT NULL,
      price REAL NOT NULL,
      advance_paid REAL DEFAULT 0.0,
      delivery_date TEXT NOT NULL,
      status TEXT DEFAULT 'En Cours' CHECK(status IN ('En Attente', 'En Cours', 'Terminé')) NOT NULL,
      notes TEXT,
      FOREIGN KEY (customer_id) REFERENCES customers (id) ON DELETE CASCADE
    );
  `);

  // Table des transactions financières
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER,
      type TEXT CHECK(type IN ('Income', 'Expense')) NOT NULL,
      amount REAL NOT NULL,
      description TEXT,
      date TEXT NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE SET NULL
    );
  `);

  // Insérer des modèles par défaut s'il n'y en a pas
  const templates = await db.getAllAsync('SELECT * FROM templates');
  if (templates.length === 0) {
    await db.runAsync(
      'INSERT INTO templates (name, fields) VALUES (?, ?)',
      ['Modèle Costume Homme', JSON.stringify(['Épaule', 'Poitrine', 'Manches', 'Longueur', 'Taille'])]
    );
    await db.runAsync(
      'INSERT INTO templates (name, fields) VALUES (?, ?)',
      ['Modèle Robe Femme', JSON.stringify(['Poitrine', 'Taille', 'Hanches', 'Longueur', 'Épaule'])]
    );
  }
};

// --- CRUD CLIENTS ---
export interface LocalCustomer {
  id?: number;
  name: string;
  phone: string;
  address?: string;
  gender: string;
  notes?: string;
}

export const getCustomers = async (): Promise<LocalCustomer[]> => {
  const db = await getDatabase();
  return await db.getAllAsync<LocalCustomer>('SELECT * FROM customers ORDER BY name ASC');
};

export const addCustomer = async (customer: LocalCustomer): Promise<number> => {
  const db = await getDatabase();
  const result = await db.runAsync(
    'INSERT INTO customers (name, phone, address, gender, notes) VALUES (?, ?, ?, ?, ?)',
    [customer.name, customer.phone, customer.address || '', customer.gender, customer.notes || '']
  );
  return result.lastInsertRowId;
};

// --- CRUD TEMPLATES ---
export interface LocalTemplate {
  id?: number;
  name: string;
  fields: string[]; // désérialisé dans les helpers
}

export const getTemplates = async (): Promise<LocalTemplate[]> => {
  const db = await getDatabase();
  const rows = await db.getAllAsync<{ id: number; name: string; fields: string }>('SELECT * FROM templates');
  return rows.map(r => ({
    id: r.id,
    name: r.name,
    fields: JSON.parse(r.fields)
  }));
};

export const addTemplate = async (name: string, fields: string[]): Promise<number> => {
  const db = await getDatabase();
  const result = await db.runAsync(
    'INSERT INTO templates (name, fields) VALUES (?, ?)',
    [name, JSON.stringify(fields)]
  );
  return result.lastInsertRowId;
};

// --- CRUD COMMANDES ---
export interface LocalOrder {
  id?: number;
  customer_id: number;
  client_name?: string; // pour les jointures
  clothing_type: string;
  price: number;
  advance_paid: number;
  delivery_date: string;
  status: string;
  notes?: string;
}

export const getOrders = async (): Promise<LocalOrder[]> => {
  const db = await getDatabase();
  const rows = await db.getAllAsync<any>(`
    SELECT orders.*, customers.name as client_name 
    FROM orders 
    JOIN customers ON orders.customer_id = customers.id
    ORDER BY orders.id DESC
  `);
  return rows;
};

export const addOrder = async (order: LocalOrder): Promise<number> => {
  const db = await getDatabase();
  const result = await db.runAsync(
    'INSERT INTO orders (customer_id, clothing_type, price, advance_paid, delivery_date, status, notes) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [order.customer_id, order.clothing_type, order.price, order.advance_paid, order.delivery_date, order.status, order.notes || '']
  );
  return result.lastInsertRowId;
};

// --- STATISTIQUES ---
export interface DashboardStats {
  totalClients: number;
  activeOrders: number;
  revenue: number;
}

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const db = await getDatabase();
  
  // Total clients
  const clientsRes = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM customers');
  const totalClients = clientsRes?.count || 0;

  // Commandes actives
  const ordersRes = await db.getFirstAsync<{ count: number }>("SELECT COUNT(*) as count FROM orders WHERE status != 'Terminé'");
  const activeOrders = ordersRes?.count || 0;

  // Revenus cumulés (somme des prix ou acomptes)
  const revenueRes = await db.getFirstAsync<{ sum: number }>("SELECT SUM(advance_paid) as sum FROM orders");
  const revenue = revenueRes?.sum || 0;

  return {
    totalClients,
    activeOrders,
    revenue
  };
};

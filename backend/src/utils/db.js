const { LowSync } = require('lowdb');
const { JSONFileSync } = require('lowdb/node');

const defaultData = {
  users: [],
  jobs: [],
  applications: [],
  sessions: []
};

const adapter = new JSONFileSync('database.json');
const db = new LowSync(adapter);

// Initialize with default data if file doesn't exist or is empty
db.data || (db.data = defaultData);
db.write();

module.exports = db;
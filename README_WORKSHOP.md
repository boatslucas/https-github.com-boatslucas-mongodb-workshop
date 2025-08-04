# My MongoDB Workshop Results

This repository contains my work from the MongoDB workshop.

## Database Used
- Database name: `mongo_workshop`
- Collection: `cars`

## Operations Performed

### 1. Database Setup
```javascript
use mongo_workshop
```

### 2. Data Insertion
- Inserted multiple car documents with make, model, year
- Added one document with nested options object

### 3. Queries Performed
- `db.cars.find({})` - Find all documents
- `db.cars.find({"make": "ford"})` - Find by specific make
- `db.cars.find({}).limit(3)` - Limit results
- `db.cars.find({}, {"year":1, "make":1, _id:0})` - Projection query

### 4. Updates
- Used `updateOne()` with `$set` operator
- Changed ford to dodge, then updated model and year

### 5. Deletions
- Used `deleteOne()` to remove a document

## Files
- `mongosh-1.js` - Complete MongoDB shell session with all commands and outputs
- `export-data.js` - Script for exporting data
- `MONGODB_RESULTS.md` - Detailed documentation

## Data Structure
The cars collection contains documents with the following structure:
```javascript
{
  _id: ObjectId,
  make: String,
  model: String,  
  year: Number,
  options: Object (optional)
}
```

// MongoDB Data Export Script
// Run this in mongosh or save as a file and execute

// Connect to your database (replace with your database name)
use('your_database_name');

// Export collections to JSON format
// Replace 'your_collection_name' with actual collection names

// Example: Export a collection to a variable
const collectionData = db.your_collection_name.find().toArray();

// Print the data (you can copy this output to a JSON file)
print("Collection Data:");
printjson(collectionData);

// Alternative: Use mongoexport command (run in terminal, not mongosh)
// mongoexport --db your_database_name --collection your_collection_name --out data/collection_name.json --jsonArray

# MongoDB Workshop Results

## Database Schema

Describe your database structure here:

```javascript
// Example collection schema
{
  _id: ObjectId,
  name: String,
  email: String,
  createdAt: Date
}
```

## Queries Performed

### Query 1: Find all users
```javascript
db.users.find()
```

### Query 2: Insert new document
```javascript
db.users.insertOne({
  name: "John Doe",
  email: "john@example.com",
  createdAt: new Date()
})
```

### Query 3: Update document
```javascript
db.users.updateOne(
  { name: "John Doe" },
  { $set: { email: "newemail@example.com" } }
)
```

## Aggregation Pipelines

```javascript
// Example aggregation pipeline
db.users.aggregate([
  { $match: { active: true } },
  { $group: { _id: "$department", count: { $sum: 1 } } },
  { $sort: { count: -1 } }
])
```

## Results and Observations

- Document your findings here
- Add any insights from your MongoDB work
- Include sample results from your queries

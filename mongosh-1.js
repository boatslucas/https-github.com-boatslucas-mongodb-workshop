test> db
test
test> use <database>
switched to db <database>
<database>> show dbs
admin   40.00 KiB
config  48.00 KiB
local   40.00 KiB
<database>> use mongo_workshop
switched to db mongo_workshop
mongo_workshop> db.example.insertOne( { x: 1} );
{
  acknowledged: true,
  insertedId: ObjectId('688d3d2776c0265785eec4a9')
}
mongo_workshop> db.collection.insertOne({key: value});
ReferenceError: value is not defined
mongo_workshop> db.cars.insertOne({ "make": "ford", "model": "explorer", "year": 2008 });
{
  acknowledged: true,
  insertedId: ObjectId('688d3e3476c0265785eec4aa')
}
mongo_workshop> db.cars.insertOne ({ "make": "ford", "model":
... "fiesta", "year": 2012;
Uncaught:
SyntaxError: Unexpected token, expected "," (2:22)

  1 | db.cars.insertOne ({ "make": "ford", "model":
> 2 | "fiesta", "year": 2012;
    |                       ^
  3 |

mongo_workshop> db.cars.insertOne ({ "make": "ford", "model":
...
... db.cars.insertOne({ "make": "ford", "model":"fiesta", "year": 2012 })
... db.cars.insertOne({ "make": "honda", "model":"civic", "year": 2015 })
... db.cars.insertOne({ "make": "chevy", "model":"impala", "year": 1975, "options": { "radio": "8-track" } })
Uncaught:
SyntaxError: Unexpected token, expected "," (4:0)

  2 |
  3 | db.cars.insertOne({ "make": "ford", "model":"fiesta", "year": 2012 })
> 4 | db.cars.insertOne({ "make": "honda", "model":"civic", "year": 2015 })
    | ^
  5 | db.cars.insertOne({ "make": "chevy", "model":"impala", "year": 1975, "options": { "radio": "8-track" } })
  6 |

mongo_workshop> db.cars.insertOne({ "make": "ford", "model":"fiesta", "year": 2012 })
... db.cars.insertOne({ "make": "honda", "model":"civic", "year": 2015 })
... db.cars.insertOne({ "make": "chevy", "model":"impala", "year": 1975, "options": { "radio": "8-track" } });
{
  acknowledged: true,
  insertedId: ObjectId('688d3f2076c0265785eec4ad')
}
mongo_workshop> db.cars.findOne({});
{
  _id: ObjectId('688d3e3476c0265785eec4aa'),
  make: 'ford',
  model: 'explorer',
  year: 2008
}
mongo_workshop> db.cars.find({});
[
  {
    _id: ObjectId('688d3e3476c0265785eec4aa'),
    make: 'ford',
    model: 'explorer',
    year: 2008
  },
  {
    _id: ObjectId('688d3f2076c0265785eec4ab'),
    make: 'ford',
    model: 'fiesta',
    year: 2012
  },
  {
    _id: ObjectId('688d3f2076c0265785eec4ac'),
    make: 'honda',
    model: 'civic',
    year: 2015
  },
  {
    _id: ObjectId('688d3f2076c0265785eec4ad'),
    make: 'chevy',
    model: 'impala',
    year: 1975,
    options: { radio: '8-track' }
  }
]
mongo_workshop> db.cars.find({"make": "ford"});
[
  {
    _id: ObjectId('688d3e3476c0265785eec4aa'),
    make: 'ford',
    model: 'explorer',
    year: 2008
  },
  {
    _id: ObjectId('688d3f2076c0265785eec4ab'),
    make: 'ford',
    model: 'fiesta',
    year: 2012
  }
]
mongo_workshop> db.cars.find({}).limit(3);
[
  {
    _id: ObjectId('688d3e3476c0265785eec4aa'),
    make: 'ford',
    model: 'explorer',
    year: 2008
  },
  {
    _id: ObjectId('688d3f2076c0265785eec4ab'),
    make: 'ford',
    model: 'fiesta',
    year: 2012
  },
  {
    _id: ObjectId('688d3f2076c0265785eec4ac'),
    make: 'honda',
    model: 'civic',
    year: 2015
  }
]
mongo_workshop> db.cars.find({}).pretty();
[
  {
    _id: ObjectId('688d3e3476c0265785eec4aa'),
    make: 'ford',
    model: 'explorer',
    year: 2008
  },
  {
    _id: ObjectId('688d3f2076c0265785eec4ab'),
    make: 'ford',
    model: 'fiesta',
    year: 2012
  },
  {
    _id: ObjectId('688d3f2076c0265785eec4ac'),
    make: 'honda',
    model: 'civic',
    year: 2015
  },
  {
    _id: ObjectId('688d3f2076c0265785eec4ad'),
    make: 'chevy',
    model: 'impala',
    year: 1975,
    options: { radio: '8-track' }
  }
]
mongo_workshop> db.cars.find({}, {"year":1, "make":1, _id:0});
[
  { make: 'ford', year: 2008 },
  { make: 'ford', year: 2012 },
  { make: 'honda', year: 2015 },
  { make: 'chevy', year: 1975 }
]
mongo_workshop> db.collection.find( { field: {$gt: value1, $lt: value2}});
ReferenceError: value1 is not defined
mongo_workshop> db.cars.find({ $where: "this.credits == this.debts" });
[
  {
    _id: ObjectId('688d3e3476c0265785eec4aa'),
    make: 'ford',
    model: 'explorer',
    year: 2008
  },
  {
    _id: ObjectId('688d3f2076c0265785eec4ab'),
    make: 'ford',
    model: 'fiesta',
    year: 2012
  },
  {
    _id: ObjectId('688d3f2076c0265785eec4ac'),
    make: 'honda',
    model: 'civic',
    year: 2015
  },
  {
    _id: ObjectId('688d3f2076c0265785eec4ad'),
    make: 'chevy',
    model: 'impala',
    year: 1975,
    options: { radio: '8-track' }
  }
]
mongo_workshop> db.collection.find ({$where: "this.credits == this.debts"});

mongo_workshop> db.cars.update({"make": "ford:}, {"make": "dodge"});
Uncaught:
SyntaxError: Unexpected token, expected "," (1:35)

> 1 | db.cars.update({"make": "ford:}, {"make": "dodge"});
    |                                    ^
  2 |

mongo_workshop> db.cars.update({"make": "ford"} , {"make": "dodge"});
DeprecationWarning: Collection.update() is deprecated. Use updateOne, updateMany, or bulkWrite.
MongoInvalidArgumentError: Update document requires atomic operators
mongo_workshop> db.cars.updateOne ({"make": "ford"}, {"make" :"dodge"});
MongoInvalidArgumentError: Update document requires atomic operators
mongo_workshop> db.cars.find({$where: "this.credits == this.debits"});
[
  {
    _id: ObjectId('688d3e3476c0265785eec4aa'),
    make: 'ford',
    model: 'explorer',
    year: 2008
  },
  {
    _id: ObjectId('688d3f2076c0265785eec4ab'),
    make: 'ford',
    model: 'fiesta',
    year: 2012
  },
  {
    _id: ObjectId('688d3f2076c0265785eec4ac'),
    make: 'honda',
    model: 'civic',
    year: 2015
  },
  {
    _id: ObjectId('688d3f2076c0265785eec4ad'),
    make: 'chevy',
    model: 'impala',
    year: 1975,
    options: { radio: '8-track' }
  }
]
mongo_workshop> db.cars.updateOne({ "make": "ford},{"make": "dodge"});
Uncaught:
SyntaxError: Unexpected token, expected "," (1:37)

> 1 | db.cars.updateOne({ "make": "ford},{"make": "dodge"});
    |                                      ^
  2 |

mongo_workshop> db.cars.updateOne({ "make": "ford"},{"make": "dodge"});
MongoInvalidArgumentError: Update document requires atomic operators
mongo_workshop> db.cars.updateOne({ "make": "ford" }, { $set: { "make": "dodge" } });
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
mongo_workshop> db.cars.db.cars.updateOne({ "make": "ford" }, { $set: { "make": "dodge" } });
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 0,
  modifiedCount: 0,
  upsertedCount: 0
}
mongo_workshop> db.cars.updateOne({ "make": "dodge"},{$set: {"model": "durango", "year": 2015} });
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
mongo_workshop> db.cars.find;
[Function: find] AsyncFunction {
  returnsPromise: true,
  apiVersions: [ 1, Infinity ],
  returnType: 'Cursor',
  serverVersions: [ '0.0.0', '999.999.999' ],
  topologies: [ 'ReplSet', 'Sharded', 'LoadBalanced', 'Standalone' ],
  deprecated: false,
  platforms: [ 'Compass', 'Browser', 'CLI' ],
  isDirectShellCommand: false,
  acceptsRawInput: false,
  shellCommandCompleter: undefined,
  newShellCommandCompleter: undefined,
  help: [Function (anonymous)] Help
}
mongo_workshop> db.cars.deleteOne({ "make": "dodge"});
{ acknowledged: true, deletedCount: 1 }
mongo_workshop> db.cars.find ({"make": "dodge"});